from dotenv import load_dotenv
from openai import OpenAI
import os

from typing import List
from pydantic import BaseModel

overview_subtitles = [
    "Why is this article important?",
    "What problem does the article address?",
    "Ease of use/adoption?",
    "How mature is the problem or tech?",
    "How it works at a high level?",
    "Constraints and limitations",
    "What new information does the article contain?",
    "Relevant sources",
]

class ArticleSummary(BaseModel):
    summary_ai: str    # AI-generated summary of the article

class OverviewItem(BaseModel):
    subtitle: str        # subtitle for which content has to be generated
    text: str        # ai generated content


class Overview(BaseModel):
    items: List[OverviewItem]

class Topic(BaseModel):
    name: str        # category identifier, e.g. "ransomware", "linux", "supply-chain attack"
    perc: str        # "0"–"100" as string; how aligned the article is with this topic


class ArticleTopics(BaseModel):
    topics_ai: List[Topic]

load_dotenv()  # loads .env from project root

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def generate_ai_topics(content: str, title: str | None = None, summary: str | None = None) -> str:
    """
    Use GPT to extract topics with alignment percentages for a given article.
    Returns a Pydantic ArticleTopics object.

    topics_ai will look like:
    [
      {"name": "python", "perc": "95"},
      {"name": "day 0 breach", "perc": "34"},
      ...
    ]
    """

    system_msg = (
        "You are a topic classifier. "
        "Given an article, you must identify key topics and how strongly the article aligns with each topic. "
        "Return ONLY structured data according to the provided schema."
    )

    user_msg = f"""
Article title: {title or ""}
Article Summary: {summary or ""}

Article content:
{content}

Instructions:
- Identify 2–5 topics that describe what this article is about.
- Each topic:
  - name: short, lowercase, snake_case or natural phrase (e.g. "python", "day_0_breach", "supply chain attack").
  - perc: a string integer from "0" to "100" indicating how strongly the article aligns with the topic
          (100 = core topic, 0 = not relevant).
- Do NOT invent topics that are not actually present in the article.
- Be conservative: if a topic is only slightly mentioned, give a low percentage.
"""

    response = client.responses.parse(
        model="gpt-5-nano-2025-08-07",
        input=[
            {"role": "system", "content": system_msg},
            {"role": "user", "content": user_msg},
        ],
        text_format=ArticleTopics,  # <- THIS enforces the JSON shape
    )

    parsed: ArticleTopics = response.output_parsed

    # ------------------------------------------------------------------
    # NORMALIZATION STEP (makes percentages sum to EXACTLY 100)
    # ------------------------------------------------------------------

    topics: List[Topic] = parsed.topics_ai

    # Convert all perc values to floats (safe even if strings)
    raw_values = [float(t.perc) for t in topics]

    total = sum(raw_values)
    if total <= 0:
        # edge case: if all zero or something strange, distribute evenly
        normalized = [100 / len(topics)] * len(topics)
    else:
        normalized = [(v / total) * 100 for v in raw_values]

    # Round to integers that sum to 100
    normalized_int = [round(x) for x in normalized]

    # Fix rounding drift (may be 99 or 101 after rounding)
    diff = 100 - sum(normalized_int)
    if diff != 0:
        # Apply correction to the largest element
        idx = normalized_int.index(max(normalized_int))
        normalized_int[idx] += diff

    # Put normalized values back into topics as strings
    for t, perc_val in zip(topics, normalized_int):
        t.perc = str(int(perc_val))

    # ------------------------------------------------------------------
    # Return final JSON string
    # ------------------------------------------------------------------
    json_string = ArticleTopics(topics_ai=topics).model_dump_json(indent=2)
    return json_string


def generate_ai_overview(content: str, title: str | None = None) -> str:
    """
    Generate an AI overview paragraph for each subtitle.

    Returns a JSON string of the form:
    {
      "items": [
        { "subtitle": "...", "text": "..." },
        ...
      ]
    }
    """
    if overview_subtitles is None or not overview_subtitles:
        raise ValueError("overview_subtitles must be a non-empty list")

    system_msg = (
        "You are a thoughtful article overview creator."
        "Given an article, you must generate a short, clear paragraph for each subtitle provided. "
        "Return ONLY structured data according to the provided schema."
    )

    subtitles_str = "\n".join(f"- {s}" for s in overview_subtitles)

    user_msg = f"""
Article title: {title or ""}

Article content:
{content}

Subtitles: 
{subtitles_str}

Instructions:
- Create overview items, one for each item in the subtitles list.
- Each overview item must have:
  - subtitle: copied exactly from the subtitles list, letter for letter
  - text: your overview of the article content for this subtitle.
- Do NOT mention things not actually present in the article.
- Be conservative, give a short and easily understood text pulling from article content.
- If you consider the subtitle not relevant for this article, just say leave text as blank string.
"""

    response = client.responses.parse(
        model="gpt-5-nano-2025-08-07",
        input=[
            {"role": "system", "content": system_msg},
            {"role": "user", "content": user_msg},
        ],
        text_format=Overview,  # <- enforce schema
    )

    parsed: Overview = response.output_parsed

    # JSON string to store / index / return
    json_string = parsed.model_dump_json(indent=2)
    return json_string


def generate_ai_summary(
    content: str,
    title: str | None = None,
) -> str:
    """
    Generate a concise AI-written summary of the article.
    Returns a JSON string of the form:
    {
      "summary_ai": "..."
    }
    """

    system_msg = (
        "You are an expert journalist. "
        "Your role is to summarize the article clearly and accurately. "
        "Return ONLY structured data that matches the provided schema."
    )

    user_msg = f"""
Article title: {title or ""}

Article content:
{content}

Instructions:
- Produce a concise summary keeping as much relevant information.
- 255 characters maximum.
- Reference only facts actually present in the article.
- Avoid speculation and avoid filler text.
- Return ONLY valid JSON in the required schema format.
"""

    response = client.responses.parse(
        model="gpt-5-nano-2025-08-07",
        input=[
            {"role": "system", "content": system_msg},
            {"role": "user", "content": user_msg},
        ],
        text_format=ArticleSummary,   # <- schema enforcement
    )

    parsed: ArticleSummary = response.output_parsed

    # Return JSON string
    json_string = parsed.model_dump_json(indent=2)
    return json_string


if __name__ == '__main__':
    title = "APT24 Deploys BADAUDIO in Years-Long Espionage Hitting Taiwan and 1,000+ Domains"
    summary = """
A China-nexus threat actor known as APT24 has been observed using a previously undocumented 
malware dubbed BADAUDIO to establish persistent remote access to compromised networks as part 
of a nearly three-year campaign.\n\"While earlier operations relied on broad strategic 
web compromises to compromise legitimate websites, APT24 has recently pivoted to using more 
sophisticated vectors targeting    
"""
    content = "A China-nexus threat actor known as\nAPT24\nhas been observed using a previously undocumented malware dubbed BADAUDIO to establish persistent remote access to compromised networks as part of a nearly three-year campaign.\n\"While earlier operations relied on broad strategic web compromises to compromise legitimate websites, APT24 has recently pivoted to using more sophisticated vectors targeting organizations in Taiwan,\" Google Threat Intelligence Group (GTIG) researchers Harsh Parashar, Tierra Duncan, and Dan Perez\nsaid\n.\n\"This includes the repeated compromise of a regional digital marketing firm to execute supply chain attacks and the use of targeted phishing campaigns.\"\nAPT24, also called Pitty Tiger, is the moniker\nassigned\nto a suspected Chinese hacking group that has targeted government, healthcare, construction and engineering, mining, non-profit, and telecommunications sectors in the U.S. and Taiwan. The group is also known to engage in cyber operations where the goal is intellectual property theft, specifically focusing on information that makes organizations competitive within their fields, per Google.\nAccording to a July 2014 report from FireEye, the adversary is\nbelieved\nto be active as early as 2008, with the attacks leveraging phishing emails to trick recipients into opening Microsoft Office documents that, in turn, exploit known security flaws in the software (e.g.,\nCVE-2012-0158\nand\nCVE-2014-1761\n) to infect systems with malware.\nSome of the malware families associated with APT24 include CT RAT, a variant of\nEnfal/Lurid Downloader\ncalled MM RAT (aka Goldsun-B), and variants of Gh0st RAT known as Paladin RAT and Leo RAT. Another notable malware put to use by the threat actor is a backdoor named\nTaidoor\n(aka Roudan).\nAPT24 is assessed to be closely related to another advanced persistent threat (APT) group called Earth Aughisky, which has also deployed Taidoor in its campaigns and has leveraged infrastructure previously attributed to APT24 as part of attacks distributing another backdoor referred to as Specas.\nBoth the malware strains, per an\nOctober 2022 report\nfrom Trend Micro, are designed to read proxy settings from a specific file \"%systemroot%\\\\system32\\\\sprxx.dll.\"\nThe latest findings from GTIG show that the BADAUDIO campaign has been underway since November 2022, with the attackers using watering holes, supply chain compromises, and spear-phishing as initial access vectors.\nA highly obfuscated malware written in C++, BADAUDIO uses\ncontrol flow flattening\nto resist reverse engineering and acts as a first-stage downloader that's capable of downloading, decrypting, and executing an AES-encrypted payload from a hard-coded command and control (C2) server. It works by gathering and exfiltrating basic system information to the server, which responds with the payload to be run on the host. In one case, it was a Cobalt Strike Beacon.\nBADAUDIO campaign overview\n\"BADAUDIO typically manifests as a malicious Dynamic Link Library (DLL) leveraging DLL Search Order Hijacking (MITRE ATT&CK T1574.001) for execution via legitimate applications,\" GTIG said. \"Recent variants observed indicate a refined execution chain: encrypted archives containing BADAUDIO DLLs along with VBS, BAT, and LNK files.\"\nFrom November 2022 to at least early September 2025, APT24 is estimated to have compromised more than 20 legitimate websites to inject malicious JavaScript code to specifically exclude visitors coming from macOS, iOS, and Android, generate a unique browser fingerprint using the FingerprintJS library, and serve them a fake pop-up urging them to download BADAUDIO under the guise of a Google Chrome update.\nThen, starting in July 2024, the hacking group breached a regional digital marketing firm in Taiwan to orchestrate a supply chain attack by injecting the malicious JavaScript into a widely used JavaScript library that the company distributed, effectively allowing it to hijack more than 1,000 domains.\nThe modified third-party script is configured to reach out to a typosquatted domain impersonating a legitimate Content Delivery Network (CDN) and fetch the attacker-controlled JavaScript to fingerprint the machine and then serve the pop-up to download BADAUDIO after validation.\n\"The compromise in June 2025 initially employed conditional script loading based on a unique web ID (the specific domain name) related to the website using the compromised third-party scripts,\" Google said. \"This suggests tailored targeting, limiting the strategic web compromise (MITRE ATT&CK T1189) to a single domain.\"\nCompromised JS supply chain attack to deliver BADAUDIO malware\n\"However, for a ten-day period in August, the conditions were temporarily lifted, allowing all 1,000 domains using the scripts to be compromised before the original restriction was reimposed.\"\nAPT24 has also been observed conducting targeted phishing attacks since August 2024, using lures related to an animal rescue organization to trick recipients into responding and ultimately deliver BADAUDIO via encrypted archives hosted on Google Drive and Microsoft OneDrive. These messages come fitted with tracking pixels to confirm whether the emails were opened by the targets and tailor their efforts accordingly.\n\"The use of advanced techniques like supply chain compromise, multi-layered social engineering, and the abuse of legitimate cloud services demonstrates the actor's capacity for persistent and adaptive espionage,\" Google said.\nChina-Nexus APT Group Targets Southeast Asia\nThe disclosure comes as CyberArmor\ndetailed\na sustained espionage campaign orchestrated by a suspected China-nexus threat actor against government, media, and news sectors in Laos, Cambodia, Singapore, the Philippines, and Indonesia. The activity has been codenamed\nAutumn Dragon\n.\nThe attack chain commences with a RAR archive likely sent as an attachment in spear-phishing messages that, when extracted, exploits a WinRAR security flaw (\nCVE-2025-8088\n, CVSS score: 8.8) to launch a batch script (\"Windows Defender Definition Update.cmd\") that sets up persistence to ensure that the malware is launched automatically when the user logs in to the system the next time.\nIt also downloads a second RAR archive hosted on Dropbox via PowerShell. The RAR archive contains two files, a legitimate executable (\"obs-browser-page.exe\") and a malicious DLL (\"libcef.dll\"). The batch script then runs the binary to sideload the DLL, which then communicates with the threat actor over Telegram to fetch commands (\"shell\"), capture screenshots (\"screenshot\"), and drop additional payloads (\"upload\").\n\"The bot controller (threat actor) uses these three commands to gather information and perform reconnaissance of the victim's computer and deploy third-stage malware,\" security researchers Nguyen Nguyen and BartBlaze said. \"This design enables the controller to remain stealthy and evade detection.\"\nThe third stage once again involves the use of DLL side-loading to launch a rogue DLL (\"CRClient.dll\") by using a real binary (\"Creative Cloud Helper.exe\"), which then decrypts and runs shellcode responsible for loading and executing the final payload, a lightweight implant written in C++ that can communicate with a remote server (\"public.megadatacloud[.]com\") and supports eight different commands -\n65, to run a specified command using \"cmd.exe,\" gather the result, and exfiltrate it back to the C2 server\n66, to load and execute a DLL\n67, to execute shellcode\n68, to update configuration\n70, to read a file supplied by the operator\n71, to open a file and write the content supplied by the operator\n72, to get/set the current directory\n73, to sleep for a random interval and terminate itself\nWhile the activity has not been tied to a specific threat actor or group, it's possibly the work of a China-nexus group possessing intermediate operational capabilities. This assessment is based on the adversary's continued targeting of countries surrounding\nthe South China Sea\n.\n\"The attack campaign is targeted,\" the researchers said. \"Throughout our analysis, we frequently observed the next stages being hosted behind Cloudflare, with geo-restrictions enabled, as well as other restrictions such as only allowing specific HTTP User Agents.\""
    print(generate_ai_summary(content, title))
