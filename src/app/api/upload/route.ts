import { v2 as cloudinary } from "cloudinary";
import { NextResponse } from "next/server";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// New route segment config
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';


export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Convert to base64
    const base64File = buffer.toString("base64");
    const mimeType = file.type;
    const dataURI = `data:${mimeType};base64,${base64File}`;

    // Upload to Cloudinary with specific options
    const uploadResponse = await cloudinary.uploader.upload(dataURI, {
      folder: process.env.CLOUDINARY_FOLDER,
      resource_type: "auto",
      allowed_formats: ["jpg", "png", "gif", "webp", "jpeg"],
      transformation: [
        { quality: "auto:good" },
        { fetch_format: "auto" }
      ]
    });

    return NextResponse.json({
      url: uploadResponse.secure_url,
      public_id: uploadResponse.public_id
    });

  } catch (error) {
    console.error("Upload error details:", error);
    
    if (error instanceof Error) {
      return NextResponse.json(
        { error: `Upload failed: ${error.message}` },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { error: "Error uploading file" },
      { status: 500 }
    );
  }
}
