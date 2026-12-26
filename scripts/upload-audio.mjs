import fs from 'fs';
import path from 'path';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import dotenv from 'dotenv';

// Load environment variables from .env
dotenv.config();

const {
  R2_ACCOUNT_ID,
  R2_ACCESS_KEY_ID,
  R2_SECRET_ACCESS_KEY,
  R2_BUCKET_NAME,
  R2_PUBLIC_URL = 'https://pub-940e465cda6146d5a358441d551b89f8.r2.dev'
} = process.env;

// Validate environment variables
const missingVars = [];
if (!R2_ACCOUNT_ID) missingVars.push('R2_ACCOUNT_ID');
if (!R2_ACCESS_KEY_ID) missingVars.push('R2_ACCESS_KEY_ID');
if (!R2_SECRET_ACCESS_KEY) missingVars.push('R2_SECRET_ACCESS_KEY');
if (!R2_BUCKET_NAME) missingVars.push('R2_BUCKET_NAME');

if (missingVars.length > 0) {
  console.error(`Error: Missing required environment variables in .env: ${missingVars.join(', ')}`);
  console.error('Please copy .env.example to .env and fill in your Cloudflare R2 credentials.');
  process.exit(1);
}

// Parse CLI arguments
const args = process.argv.slice(2);
if (args.length < 4) {
  console.error('Usage: node scripts/upload-audio.mjs <path-to-mp3> "<Track Title>" "<Chapter or Game Usage>" "<Mood/Style Description>"');
  process.exit(1);
}

const [filePathArg, trackTitle, chapterOrGameUsage, moodStyleDescription] = args;
const absoluteFilePath = path.resolve(filePathArg);

if (!fs.existsSync(absoluteFilePath)) {
  console.error(`Error: MP3 file not found at ${absoluteFilePath}`);
  process.exit(1);
}

// Initialize S3 Client for Cloudflare R2
const s3 = new S3Client({
  region: 'auto',
  endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: R2_ACCESS_KEY_ID,
    secretAccessKey: R2_SECRET_ACCESS_KEY,
  },
});

const fileName = `${trackTitle}.mp3`;
const s3Key = `audio/${fileName}`;
const encodedFileName = encodeURIComponent(fileName).replace(/%20/g, '%20');
const publicUrl = `${R2_PUBLIC_URL.replace(/\/$/, '')}/audio/${encodedFileName}`;

async function main() {
  try {
    console.log(`Reading MP3 file from ${absoluteFilePath}...`);
    const fileStream = fs.createReadStream(absoluteFilePath);
    const fileStats = fs.statSync(absoluteFilePath);

    console.log(`Uploading "${trackTitle}" to Cloudflare R2 bucket "${R2_BUCKET_NAME}" as "${s3Key}"...`);
    const uploadCommand = new PutObjectCommand({
      Bucket: R2_BUCKET_NAME,
      Key: s3Key,
      Body: fileStream,
      ContentType: 'audio/mpeg',
      ContentLength: fileStats.size,
    });

    await s3.send(uploadCommand);
    console.log(`Successfully uploaded to R2!`);
    console.log(`Public URL: ${publicUrl}`);

    // Append new row to ../Catholic-Second-Brain/10-Hubs/Hub - Media & R2 Assets.md
    const secondBrainPath = path.resolve('../Catholic-Second-Brain/10-Hubs/Hub - Media & R2 Assets.md');
    if (fs.existsSync(secondBrainPath)) {
      let content = fs.readFileSync(secondBrainPath, 'utf8');
      
      // Construct markdown table row:
      // | **Track Title** | Mood/Style Description | `Public URL` | Chapter or Game Usage |
      const newRow = `| **${trackTitle}** | ${moodStyleDescription} | \`${publicUrl}\` | ${chapterOrGameUsage} |`;

      // Find the "## Live R2 Audio Assets" section and insert the row into its markdown table
      const headerMarker = '## Live R2 Audio Assets';
      const headerIndex = content.indexOf(headerMarker);

      if (headerIndex !== -1) {
        // Find the table separator line `| :--- | ...`
        const tableHeaderEndIndex = content.indexOf('| :--- |', headerIndex);
        if (tableHeaderEndIndex !== -1) {
          // Find the end of that table header line
          const newlineAfterHeader = content.indexOf('\n', tableHeaderEndIndex);
          if (newlineAfterHeader !== -1) {
            // Insert the new row right after the table header
            content = content.slice(0, newlineAfterHeader + 1) + newRow + '\n' + content.slice(newlineAfterHeader + 1);
            fs.writeFileSync(secondBrainPath, content, 'utf8');
            console.log(`Successfully added track row to Second Brain: ${secondBrainPath}`);
          } else {
            console.warn('Warning: Could not locate newline after table header in Second Brain markdown.');
          }
        } else {
          console.warn('Warning: Could not locate markdown table separator in Second Brain markdown.');
        }
      } else {
        console.warn('Warning: Could not locate "## Live R2 Audio Assets" in Second Brain markdown.');
      }
    } else {
      console.warn(`Warning: Second Brain Hub file not found at ${secondBrainPath}. Skipping markdown update.`);
    }

    console.log('Audio upload pipeline completed successfully!');
  } catch (error) {
    console.error('Error during upload pipeline:', error);
    process.exit(1);
  }
}

main();
