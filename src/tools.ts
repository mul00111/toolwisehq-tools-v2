export type ToolStatus = 'Ready' | 'Planned' | 'API required';
export type Tool = { id: string; name: string; category: string; description: string; status: ToolStatus };
export const tools: Tool[] = [
  {
    "id": "tool-001",
    "name": "PDF Merger",
    "category": "PDF",
    "description": "Combine multiple PDF files into one document.",
    "status": "Planned"
  },
  {
    "id": "tool-002",
    "name": "PDF Splitter",
    "category": "PDF",
    "description": "Extract selected pages from a PDF.",
    "status": "Planned"
  },
  {
    "id": "tool-003",
    "name": "PDF Compressor",
    "category": "PDF",
    "description": "Reduce PDF file size where browser processing permits.",
    "status": "Planned"
  },
  {
    "id": "tool-004",
    "name": "PDF to Word",
    "category": "PDF",
    "description": "Convert PDF text into an editable document.",
    "status": "Planned"
  },
  {
    "id": "tool-005",
    "name": "Word to PDF",
    "category": "PDF",
    "description": "Export documents to PDF.",
    "status": "Planned"
  },
  {
    "id": "tool-006",
    "name": "PDF to JPG",
    "category": "PDF",
    "description": "Convert PDF pages into images.",
    "status": "Planned"
  },
  {
    "id": "tool-007",
    "name": "JPG to PDF",
    "category": "PDF",
    "description": "Create a PDF from images.",
    "status": "Planned"
  },
  {
    "id": "tool-008",
    "name": "PDF Lock",
    "category": "PDF",
    "description": "Protect a PDF with a password.",
    "status": "Planned"
  },
  {
    "id": "tool-009",
    "name": "PDF Unlock",
    "category": "PDF",
    "description": "Remove protection from a PDF you are authorized to modify.",
    "status": "Planned"
  },
  {
    "id": "tool-010",
    "name": "PDF Page Rotator",
    "category": "PDF",
    "description": "Rotate pages in a PDF.",
    "status": "Planned"
  },
  {
    "id": "tool-011",
    "name": "Image Compressor",
    "category": "Image",
    "description": "Compress images in your browser.",
    "status": "Planned"
  },
  {
    "id": "tool-012",
    "name": "Image Resizer",
    "category": "Image",
    "description": "Resize an image to custom dimensions.",
    "status": "Planned"
  },
  {
    "id": "tool-013",
    "name": "Background Remover",
    "category": "Image",
    "description": "Remove image backgrounds using an optional model/API.",
    "status": "Planned"
  },
  {
    "id": "tool-014",
    "name": "Image Cropper",
    "category": "Image",
    "description": "Crop images to custom dimensions.",
    "status": "Planned"
  },
  {
    "id": "tool-015",
    "name": "Image Converter",
    "category": "Image",
    "description": "Convert common image formats.",
    "status": "Planned"
  },
  {
    "id": "tool-016",
    "name": "Image Upscaler",
    "category": "Image",
    "description": "Increase image dimensions using an optional AI model.",
    "status": "Planned"
  },
  {
    "id": "tool-017",
    "name": "Image Blur Tool",
    "category": "Image",
    "description": "Blur selected areas of an image.",
    "status": "Planned"
  },
  {
    "id": "tool-018",
    "name": "Image Watermark Tool",
    "category": "Image",
    "description": "Add or remove your own watermark.",
    "status": "Planned"
  },
  {
    "id": "tool-019",
    "name": "Photo Collage Maker",
    "category": "Image",
    "description": "Arrange photos into a collage.",
    "status": "Planned"
  },
  {
    "id": "tool-020",
    "name": "Image Color Picker",
    "category": "Image",
    "description": "Pick colors from an uploaded image.",
    "status": "Planned"
  },
  {
    "id": "tool-021",
    "name": "AI Article Writer",
    "category": "AI Writing",
    "description": "Draft articles with a connected AI provider.",
    "status": "API required"
  },
  {
    "id": "tool-022",
    "name": "AI Blog Post Generator",
    "category": "AI Writing",
    "description": "Generate blog post outlines and drafts.",
    "status": "API required"
  },
  {
    "id": "tool-023",
    "name": "AI Email Writer",
    "category": "AI Writing",
    "description": "Draft professional emails.",
    "status": "API required"
  },
  {
    "id": "tool-024",
    "name": "AI Story Generator",
    "category": "AI Writing",
    "description": "Create original stories.",
    "status": "API required"
  },
  {
    "id": "tool-025",
    "name": "AI Essay Writer",
    "category": "AI Writing",
    "description": "Create essay outlines and drafts.",
    "status": "API required"
  },
  {
    "id": "tool-026",
    "name": "Paragraph Rewriter",
    "category": "AI Writing",
    "description": "Rewrite text in a selected tone.",
    "status": "API required"
  },
  {
    "id": "tool-027",
    "name": "Grammar Checker",
    "category": "AI Writing",
    "description": "Review grammar and clarity.",
    "status": "API required"
  },
  {
    "id": "tool-028",
    "name": "Text Summarizer",
    "category": "AI Writing",
    "description": "Summarize long text.",
    "status": "API required"
  },
  {
    "id": "tool-029",
    "name": "AI Title Generator",
    "category": "AI Writing",
    "description": "Suggest titles for content.",
    "status": "API required"
  },
  {
    "id": "tool-030",
    "name": "Meta Description Generator",
    "category": "AI Writing",
    "description": "Draft SEO meta descriptions.",
    "status": "API required"
  },
  {
    "id": "tool-031",
    "name": "AI Image Generator",
    "category": "AI Design",
    "description": "Generate images with a connected image model.",
    "status": "API required"
  },
  {
    "id": "tool-032",
    "name": "AI Logo Maker",
    "category": "AI Design",
    "description": "Create logo concepts.",
    "status": "API required"
  },
  {
    "id": "tool-033",
    "name": "AI Poster Maker",
    "category": "AI Design",
    "description": "Design promotional posters.",
    "status": "API required"
  },
  {
    "id": "tool-034",
    "name": "AI Thumbnail Maker",
    "category": "AI Design",
    "description": "Create video thumbnail concepts.",
    "status": "API required"
  },
  {
    "id": "tool-035",
    "name": "AI Banner Maker",
    "category": "AI Design",
    "description": "Create web and social banners.",
    "status": "API required"
  },
  {
    "id": "tool-036",
    "name": "Business Card Maker",
    "category": "AI Design",
    "description": "Create printable business cards.",
    "status": "Planned"
  },
  {
    "id": "tool-037",
    "name": "Invitation Card Maker",
    "category": "AI Design",
    "description": "Create invitation cards.",
    "status": "Planned"
  },
  {
    "id": "tool-038",
    "name": "Social Media Post Maker",
    "category": "AI Design",
    "description": "Create social media graphics.",
    "status": "Planned"
  },
  {
    "id": "tool-039",
    "name": "Background Generator",
    "category": "AI Design",
    "description": "Generate background artwork.",
    "status": "API required"
  },
  {
    "id": "tool-040",
    "name": "Color Palette Generator",
    "category": "AI Design",
    "description": "Create matching color palettes.",
    "status": "Ready"
  },
  {
    "id": "tool-041",
    "name": "YouTube Thumbnail Downloader",
    "category": "Video",
    "description": "Retrieve a public video thumbnail where permitted.",
    "status": "Planned"
  },
  {
    "id": "tool-042",
    "name": "YouTube Tag Generator",
    "category": "Video",
    "description": "Suggest relevant video tags.",
    "status": "API required"
  },
  {
    "id": "tool-043",
    "name": "YouTube Title Generator",
    "category": "Video",
    "description": "Generate video title ideas.",
    "status": "API required"
  },
  {
    "id": "tool-044",
    "name": "YouTube Description Generator",
    "category": "Video",
    "description": "Draft video descriptions.",
    "status": "API required"
  },
  {
    "id": "tool-045",
    "name": "Video Compressor",
    "category": "Video",
    "description": "Compress video in-browser where supported.",
    "status": "Planned"
  },
  {
    "id": "tool-046",
    "name": "Video to GIF",
    "category": "Video",
    "description": "Convert short clips to GIF.",
    "status": "Planned"
  },
  {
    "id": "tool-047",
    "name": "GIF Maker",
    "category": "Video",
    "description": "Create GIFs from images.",
    "status": "Planned"
  },
  {
    "id": "tool-048",
    "name": "Video Trimmer",
    "category": "Video",
    "description": "Trim local video files.",
    "status": "Planned"
  },
  {
    "id": "tool-049",
    "name": "Video Metadata Checker",
    "category": "Video",
    "description": "Inspect local video metadata.",
    "status": "Planned"
  },
  {
    "id": "tool-050",
    "name": "YouTube SEO Analyzer",
    "category": "Video",
    "description": "Analyze public metadata and content inputs.",
    "status": "Planned"
  },
  {
    "id": "tool-051",
    "name": "Text to Speech",
    "category": "Audio",
    "description": "Read text aloud using browser voices.",
    "status": "Ready"
  },
  {
    "id": "tool-052",
    "name": "Speech to Text",
    "category": "Audio",
    "description": "Transcribe speech where browser support exists.",
    "status": "Planned"
  },
  {
    "id": "tool-053",
    "name": "Audio Converter",
    "category": "Audio",
    "description": "Convert supported audio formats.",
    "status": "Planned"
  },
  {
    "id": "tool-054",
    "name": "Audio Trimmer",
    "category": "Audio",
    "description": "Trim local audio files.",
    "status": "Planned"
  },
  {
    "id": "tool-055",
    "name": "Audio Merger",
    "category": "Audio",
    "description": "Combine audio clips.",
    "status": "Planned"
  },
  {
    "id": "tool-056",
    "name": "Voice Recorder",
    "category": "Audio",
    "description": "Record microphone audio with permission.",
    "status": "Planned"
  },
  {
    "id": "tool-057",
    "name": "Audio Compressor",
    "category": "Audio",
    "description": "Reduce audio file size.",
    "status": "Planned"
  },
  {
    "id": "tool-058",
    "name": "Noise Reduction",
    "category": "Audio",
    "description": "Reduce noise using local processing or a model.",
    "status": "Planned"
  },
  {
    "id": "tool-059",
    "name": "Audio Speed Changer",
    "category": "Audio",
    "description": "Change playback speed.",
    "status": "Ready"
  },
  {
    "id": "tool-060",
    "name": "Audio Volume Booster",
    "category": "Audio",
    "description": "Adjust audio playback gain.",
    "status": "Planned"
  },
  {
    "id": "tool-061",
    "name": "JSON Formatter",
    "category": "Developer",
    "description": "Format and validate JSON.",
    "status": "Ready"
  },
  {
    "id": "tool-062",
    "name": "JSON Validator",
    "category": "Developer",
    "description": "Check whether JSON is valid.",
    "status": "Ready"
  },
  {
    "id": "tool-063",
    "name": "HTML Editor",
    "category": "Developer",
    "description": "Edit and preview HTML safely.",
    "status": "Planned"
  },
  {
    "id": "tool-064",
    "name": "CSS Minifier",
    "category": "Developer",
    "description": "Minify CSS text.",
    "status": "Ready"
  },
  {
    "id": "tool-065",
    "name": "JavaScript Minifier",
    "category": "Developer",
    "description": "Minify JavaScript using a safe parser.",
    "status": "Planned"
  },
  {
    "id": "tool-066",
    "name": "Base64 Encoder",
    "category": "Developer",
    "description": "Encode text to Base64.",
    "status": "Ready"
  },
  {
    "id": "tool-067",
    "name": "Base64 Decoder",
    "category": "Developer",
    "description": "Decode Base64 text.",
    "status": "Ready"
  },
  {
    "id": "tool-068",
    "name": "QR Code Generator",
    "category": "Developer",
    "description": "Generate QR codes.",
    "status": "Planned"
  },
  {
    "id": "tool-069",
    "name": "URL Encoder",
    "category": "Developer",
    "description": "Encode URL components.",
    "status": "Ready"
  },
  {
    "id": "tool-070",
    "name": "Password Generator",
    "category": "Developer",
    "description": "Generate strong random passwords locally.",
    "status": "Planned"
  },
  {
    "id": "tool-071",
    "name": "Website Speed Checker",
    "category": "SEO",
    "description": "Measure page performance with an authorized API.",
    "status": "API required"
  },
  {
    "id": "tool-072",
    "name": "Word Counter",
    "category": "SEO",
    "description": "Count words, characters and reading time.",
    "status": "Ready"
  },
  {
    "id": "tool-073",
    "name": "Keyword Density Checker",
    "category": "SEO",
    "description": "Calculate keyword frequency in text.",
    "status": "Planned"
  },
  {
    "id": "tool-074",
    "name": "Sitemap Generator",
    "category": "SEO",
    "description": "Generate a sitemap template for your site.",
    "status": "Planned"
  },
  {
    "id": "tool-075",
    "name": "Robots.txt Generator",
    "category": "SEO",
    "description": "Create a robots.txt template.",
    "status": "Planned"
  },
  {
    "id": "tool-076",
    "name": "Meta Tag Generator",
    "category": "SEO",
    "description": "Generate basic metadata tags.",
    "status": "Planned"
  },
  {
    "id": "tool-077",
    "name": "Schema Markup Generator",
    "category": "SEO",
    "description": "Generate JSON-LD templates.",
    "status": "Planned"
  },
  {
    "id": "tool-078",
    "name": "Broken Link Checker",
    "category": "SEO",
    "description": "Check links with a server-side crawler.",
    "status": "API required"
  },
  {
    "id": "tool-079",
    "name": "SERP Snippet Preview",
    "category": "SEO",
    "description": "Preview title and description snippets.",
    "status": "Ready"
  },
  {
    "id": "tool-080",
    "name": "Favicon Generator",
    "category": "SEO",
    "description": "Create favicon assets from an image.",
    "status": "Planned"
  },
  {
    "id": "tool-081",
    "name": "Math Calculator",
    "category": "Education",
    "description": "Calculate basic arithmetic.",
    "status": "Planned"
  },
  {
    "id": "tool-082",
    "name": "Percentage Calculator",
    "category": "Education",
    "description": "Calculate percentages.",
    "status": "Planned"
  },
  {
    "id": "tool-083",
    "name": "GPA Calculator",
    "category": "Education",
    "description": "Calculate grade point averages.",
    "status": "Planned"
  },
  {
    "id": "tool-084",
    "name": "Age Calculator",
    "category": "Education",
    "description": "Calculate age from a date of birth.",
    "status": "Planned"
  },
  {
    "id": "tool-085",
    "name": "Unit Converter",
    "category": "Education",
    "description": "Convert common units.",
    "status": "Planned"
  },
  {
    "id": "tool-086",
    "name": "English Grammar Checker",
    "category": "Education",
    "description": "Review grammar with an AI provider.",
    "status": "API required"
  },
  {
    "id": "tool-087",
    "name": "Translation Tool",
    "category": "Education",
    "description": "Translate text with an optional provider.",
    "status": "API required"
  },
  {
    "id": "tool-088",
    "name": "Dictionary",
    "category": "Education",
    "description": "Look up word definitions with a dictionary source.",
    "status": "API required"
  },
  {
    "id": "tool-089",
    "name": "Notes Generator",
    "category": "Education",
    "description": "Turn notes into structured summaries.",
    "status": "API required"
  },
  {
    "id": "tool-090",
    "name": "Flashcard Maker",
    "category": "Education",
    "description": "Create and study flashcards.",
    "status": "Planned"
  },
  {
    "id": "tool-091",
    "name": "Resume Builder",
    "category": "Business",
    "description": "Build a printable resume.",
    "status": "Planned"
  },
  {
    "id": "tool-092",
    "name": "Invoice Generator",
    "category": "Business",
    "description": "Create printable invoices.",
    "status": "Planned"
  },
  {
    "id": "tool-093",
    "name": "GST Calculator",
    "category": "Business",
    "description": "Calculate GST amounts.",
    "status": "Planned"
  },
  {
    "id": "tool-094",
    "name": "EMI Calculator",
    "category": "Business",
    "description": "Estimate loan instalments.",
    "status": "Planned"
  },
  {
    "id": "tool-095",
    "name": "Profit Calculator",
    "category": "Business",
    "description": "Calculate revenue, cost and profit.",
    "status": "Planned"
  },
  {
    "id": "tool-096",
    "name": "Business Name Generator",
    "category": "Business",
    "description": "Generate business name ideas.",
    "status": "Planned"
  },
  {
    "id": "tool-097",
    "name": "QR Business Card",
    "category": "Business",
    "description": "Create a shareable digital business card.",
    "status": "Planned"
  },
  {
    "id": "tool-098",
    "name": "Daily Planner",
    "category": "Business",
    "description": "Plan daily tasks locally.",
    "status": "Planned"
  },
  {
    "id": "tool-099",
    "name": "To-Do List",
    "category": "Business",
    "description": "Manage a local task list.",
    "status": "Planned"
  },
  {
    "id": "tool-100",
    "name": "Meeting Notes Summarizer",
    "category": "Business",
    "description": "Summarize meeting notes with AI.",
    "status": "API required"
  }
];
