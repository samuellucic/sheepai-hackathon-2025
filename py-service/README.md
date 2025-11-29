## Instaling uv

There are multiple ways to install the UV, all of which can be found on [offical website](https://docs.astral.sh/uv/getting-started/installation/)

## Using venv

Install the venv:
```bash
uv venv
```

## Installing dependencies

Download the dependencies:
```bash
uv sync
```

## Working with dependencies

To add the needed dependency run:
```bash
uv add <dependency>
```

Dependencies can also be easily be removed using:
```bash
uv remove <dependency>
```

## File explanation

There are multiple files connected to uv:
* `.python-version` - defines the Python version
* `pyproject.toml` - contains project metadata
* `uv.lock` - contains information about project dependencies
* `.venv` - virutal environment


## GAD Instructions

```bash
uv sync
docker compose up -d
uv run main.py
```
