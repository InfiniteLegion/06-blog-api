import { useMemo } from "react";
import JoditEditor from "jodit-react";

const RichEditor = ({ value, onChange }) => {
  const config = useMemo(
    () => ({
      readonly: false,
      height: 420,
      editorCssClass: "post-editor",
      style: {
        padding: "16px 20px",
        fontFamily: "Newsreader, Georgia, serif",
        fontSize: "20px",
      },
      allowResizeX: false,
      allowResizeY: false,
      buttons:
        "bold,italic,underline,|,paragraph,|,ul,ol,|,quote,link,source,|,eraser",
    }),
    [],
  );

  return (
    <JoditEditor
      value={value}
      config={config}
      onBlur={(html) => onChange(html)}
    />
  );
};

export default RichEditor;
