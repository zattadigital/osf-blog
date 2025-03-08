import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Youtube from "@tiptap/extension-youtube";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { createLowlight } from "lowlight";
import js from "highlight.js/lib/languages/javascript";
import { useCallback } from "react";

const lowlight = createLowlight();
lowlight.register("js", js);

interface EditorProps {
  onChange?: (html: string) => void;
  content?: string;
}

const Editor = ({ onChange, content = "" }: EditorProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      Youtube.configure({
        HTMLAttributes: {
          class: "w-full aspect-video rounded-lg",
        },
      }),
      CodeBlockLowlight.configure({
        lowlight,
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class:
          "prose prose-sm sm:prose lg:prose-lg xl:prose-2xl focus:outline-none dark:prose-invert",
      },
    },
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
  });

  const addImage = useCallback(() => {
    const url = window.prompt("URL");
    if (url && editor) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  const addYoutubeVideo = useCallback(() => {
    const url = window.prompt("YouTube URL");
    if (url && editor) {
      editor.chain().focus().setYoutubeVideo({ src: url }).run();
    }
  }, [editor]);

  if (!editor) {
    return null;
  }

  return (
    <div className="rounded-lg border border-gray-300 bg-white dark:border-gray-700 dark:bg-gray-800">
      <div className="border-b border-gray-300 p-2 dark:border-gray-700">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-700 ${
              editor.isActive("bold") ? "bg-gray-200 dark:bg-gray-700" : ""
            }`}
          >
            Bold
          </button>
          <button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-700 ${
              editor.isActive("italic") ? "bg-gray-200 dark:bg-gray-700" : ""
            }`}
          >
            Italic
          </button>
          <button
            onClick={() => editor.chain().focus().toggleCode().run()}
            className={`rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-700 ${
              editor.isActive("code") ? "bg-gray-200 dark:bg-gray-700" : ""
            }`}
          >
            Code
          </button>
          <button
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            className={`rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-700 ${
              editor.isActive("codeBlock") ? "bg-gray-200 dark:bg-gray-700" : ""
            }`}
          >
            Code Block
          </button>
          <button
            onClick={addImage}
            className="rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Image
          </button>
          <button
            onClick={addYoutubeVideo}
            className="rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            YouTube
          </button>
        </div>
      </div>
      <EditorContent editor={editor} className="p-4" />
    </div>
  );
};

export default Editor; 