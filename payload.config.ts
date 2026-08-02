import sharp from 'sharp'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { s3Storage } from '@payloadcms/storage-s3'

import { buildConfig } from 'payload'
import { Shaders } from "@/collections/Shaders";
import { Media } from "@/collections/Media";
import { VisualEffects } from "@/collections/VisualEffects";
import { Posts } from "@/collections/Posts";

export default buildConfig({
  collections: [
    Shaders,
    VisualEffects,
    Media,
    Posts,
  ],
  admin: {
    livePreview: {
      url: "http://localhost:3000",
      collections: [
        'posts',
        'shaders',
      ]
    }
  },
  plugins: [
    s3Storage({
      collections: {
        media: true
      },
      bucket: process.env.S3_BUCKET || '',
      config: {
        endpoint: process.env.S3_ENDPOINT,
        region: process.env.S3_REGION,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
        forcePathStyle: true,
      },
    })
  ],

  editor: lexicalEditor(),

  secret: process.env.PAYLOAD_SECRET || '',

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    }
  }),

  // If you want to resize images, crop, set focal point, etc.
  // make sure to install it and pass it to the config.
  // This is optional - if you don't need to do these things,
  // you don't need it!
  sharp,
})