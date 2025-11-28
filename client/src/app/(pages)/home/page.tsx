'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Box, Button, FormControlLabel, Input, Radio, RadioGroup, TextField, Typography } from '@mui/material';
import { useDialog } from '@/app/hooks/useDialog';
import DataCollectionDialog from '@/app/components/DataCollectionDialog/DataCollectionDialog';
import { ContentType } from '@/app/types/types';
import useInputSaver from '@/app/hooks/useInputSaver';
import { createDetection } from '@/app/api/api';
import { CloudUploadIcon } from 'lucide-react';

const ContentEvaluationPage = () => {
  const [content, setContent] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [contentType, setContentType] = useState<string>(ContentType.SMS);
  const [percentage, setPercentage] = useState<number | null>(null);
  const [fraud, setFraud] = useState(false);

  const { isOpen, open, close } = useDialog();
  const [savedInput, onInputChange, reset] = useInputSaver();

  useEffect(() => {
    const dataConsent = localStorage.getItem('dataConsent');
    if (dataConsent !== 'true') {
      open();
    }
  }, [open]);

  const handleContentChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files && contentType === ContentType.IMAGE) {
        const reader = new FileReader();
        reader.readAsDataURL(event.target.files[0]);
        reader.onload = () => setContent(reader.result as string);
        setName(event.target.files![0].name);
      }

      const value = event.target.value;
      setContent(value);
      onInputChange(value);
    },
    [contentType, onInputChange]
  );

  const handleContentTypeChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setContentType(event.target.value);
  }, []);

  const handleEvaluate = useCallback(async () => {
    const dataConsent = localStorage.getItem('dataConsent');
    if (dataConsent === 'true') {
      try {
        // obvezno savedInput prije glavnog
        const response = await createDetection({
          type: contentType,
          contents: contentType === ContentType.IMAGE ? [content] : [...savedInput, content],
        });
        setPercentage(response.certainty);
        setFraud(response.fraud);
        reset();
        console.log('Response:', response);
      } catch (error) {
        console.error('Error:', error);
      }
    } else {
      open();
    }
  }, [content, contentType, open, savedInput]);

  const handleAccept = useCallback(() => {
    console.log('User accepted');
    localStorage.setItem('dataConsent', 'true');
    close();
  }, [close]);

  const handleDeny = useCallback(() => {
    console.log('User denied');
    localStorage.setItem('dataConsent', 'false');
    close();
  }, [close]);

  useEffect(() => {
    if (contentType === ContentType.IMAGE) {
      setContent('');
    }
  }, [contentType]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        height: '100%',
        padding: 2,
        overflow: 'hidden',
      }}>
      <Box sx={{ flex: 1, paddingRight: 2, overflow: 'auto' }}>
        <Box sx={{ paddingLeft: 2 }}>
          <Typography variant="h6" gutterBottom>
            Enter Content
          </Typography>
        </Box>
        {contentType !== ContentType.IMAGE ? (
          <TextField
            multiline
            rows={20}
            fullWidth
            variant="outlined"
            placeholder="Type your content here..."
            value={content}
            onChange={handleContentChange}
          />
        ) : (
          <>
            <Button
              component="label"
              role={undefined}
              variant="contained"
              tabIndex={-1}
              startIcon={<CloudUploadIcon />}>
              {content ? name : 'Upload files'}
              <Input
                sx={{ display: 'none' }}
                type="file"
                onChange={handleContentChange}
                inputProps={{
                  accept: 'image/*',
                }}
              />
            </Button>
          </>
        )}
        {percentage !== null && (
          <Box sx={{ mt: 4, textAlign: 'center' }}>
            <Typography
              variant="h6"
              align="center"
              gutterBottom
              sx={{
                fontWeight: 'bold',
                color: '#3b2f2f',
              }}>
              {`Decision: fraud=${fraud}`}
            </Typography>
            <Typography
              variant="h6"
              align="center"
              gutterBottom
              sx={{
                fontWeight: 'bold',
                color: '#3b2f2f',
              }}>
              {`Certainty of the decision: ${(percentage * 100).toFixed(2)}%`}
            </Typography>
            <Box
              sx={{
                position: 'relative',
                height: 20,
                borderRadius: 10,
                background: '#3b2f2f',
                overflow: 'hidden',
                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
              }}>
              <Box
                sx={{
                  position: 'absolute',
                  height: '100%',
                  width: `${percentage * 100}%`,
                  background: `linear-gradient(90deg, #f6d365, #f56342)`,
                  transition: 'width 0.5s ease-in-out',
                }}
              />
            </Box>
          </Box>
        )}
      </Box>

      <Box
        sx={{
          width: '20%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          overflow: 'hidden',
          padding: 2,
          paddingTop: 15,
          paddingBottom: 15,
        }}>
        <Box sx={{ width: '100%' }}>
          <Typography variant="h6" gutterBottom>
            Select Content Type
          </Typography>
          <RadioGroup value={contentType} onChange={handleContentTypeChange}>
            <FormControlLabel value={ContentType.SMS} control={<Radio />} label="SMS" />
            <FormControlLabel value={ContentType.EMAIL} control={<Radio />} label="Email" />
            <FormControlLabel value={ContentType.PLAIN_TEXT} control={<Radio />} label="Plain Text" />
            <FormControlLabel value={ContentType.IMAGE} control={<Radio />} label="Image" />
          </RadioGroup>
        </Box>
        <Box sx={{ width: '100%', paddingTop: 10 }}>
          <Button variant="contained" color="primary" fullWidth onClick={handleEvaluate}>
            Evaluate
          </Button>
          <DataCollectionDialog isOpen={isOpen} onClose={close} onAccept={handleAccept} onDeny={handleDeny} />
        </Box>
      </Box>
    </Box>
  );
};

export default ContentEvaluationPage;
