"use client";

import { useEffect, useRef } from "react";
import { EditorState, Compartment } from "@codemirror/state";
import {
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
  highlightActiveLineGutter,
  drawSelection,
} from "@codemirror/view";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import {
  bracketMatching,
  indentOnInput,
  syntaxHighlighting,
  defaultHighlightStyle,
} from "@codemirror/language";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { python } from "@codemirror/lang-python";
import { sql } from "@codemirror/lang-sql";
import { cpp } from "@codemirror/lang-cpp";
import { java } from "@codemirror/lang-java";
import { rust } from "@codemirror/lang-rust";
import { php } from "@codemirror/lang-php";
import { oneDark } from "@codemirror/theme-one-dark";

function getLanguageExtension(lang) {
  switch (lang) {
    case "html":
      return html();
    case "css":
      return css();
    case "jsx":
      return javascript({ jsx: true });
    case "tsx":
      return javascript({ jsx: true, typescript: true });
    case "ts":
    case "typescript":
      return javascript({ typescript: true });
    case "python":
    case "py":
      return python();
    case "sql":
      return sql();
    case "c":
    case "cpp":
      return cpp();
    case "java":
    case "go":
      return java();
    case "rust":
      return rust();
    case "php":
      return php();
    default:
      return javascript({ jsx: false });
  }
}

const lightTheme = EditorView.theme({
  "&": {
    backgroundColor: "#ffffff",
    color: "#1e1e2e",
  },
  ".cm-gutters": {
    backgroundColor: "#f8f7fb",
    color: "#7c7c93",
    borderRight: "1px solid #e2e0ec",
  },
  ".cm-activeLine": {
    backgroundColor: "#f2f1f7",
  },
  ".cm-activeLineGutter": {
    backgroundColor: "#eae8f3",
  },
});

function buildSizingTheme(fontSize, minHeight) {
  return EditorView.theme({
    "&": {
      height: "100%",
      width: "100%",
      maxWidth: "100%",
      minHeight,
      fontSize: `${fontSize}px`,
      fontFamily: "var(--font-mono), ui-monospace, monospace",
    },
    ".cm-scroller": {
      overflow: "auto",
      maxWidth: "100%",
      lineHeight: "1.6",
    },
    ".cm-content": {
      padding: "10px 0",
    },
  });
}

export default function CodeMirrorEditor({
  value = "",
  onChange,
  language = "js",
  theme = "dark",
  minHeight = "360px",
  fontSize = 14,
  wordWrap = true,
}) {
  const containerRef = useRef(null);
  const viewRef = useRef(null);
  const onChangeRef = useRef(onChange);
  const langCompRef = useRef(new Compartment());
  const themeCompRef = useRef(new Compartment());
  const sizeCompRef = useRef(new Compartment());
  const wrapCompRef = useRef(new Compartment());

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!containerRef.current) return;
    const langComp = langCompRef.current;
    const themeComp = themeCompRef.current;
    const sizeComp = sizeCompRef.current;
    const wrapComp = wrapCompRef.current;

    const startState = EditorState.create({
      doc: value,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        history(),
        drawSelection(),
        indentOnInput(),
        syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
        bracketMatching(),
        highlightActiveLine(),
        keymap.of([indentWithTab, ...defaultKeymap, ...historyKeymap]),
        sizeComp.of(buildSizingTheme(fontSize, minHeight)),
        wrapComp.of(wordWrap ? EditorView.lineWrapping : []),
        langComp.of(getLanguageExtension(language)),
        themeComp.of(theme === "dark" ? oneDark : lightTheme),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current?.(update.state.doc.toString());
          }
        }),
      ],
    });

    const view = new EditorView({
      state: startState,
      parent: containerRef.current,
    });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // Mount once; updates handled dynamically via Compartments
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const currentDoc = view.state.doc.toString();
    if (value !== currentDoc) {
      view.dispatch({
        changes: { from: 0, to: currentDoc.length, insert: value },
      });
    }
  }, [value]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: langCompRef.current.reconfigure(getLanguageExtension(language)),
    });
  }, [language]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: themeCompRef.current.reconfigure(theme === "dark" ? oneDark : lightTheme),
    });
  }, [theme]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: sizeCompRef.current.reconfigure(buildSizingTheme(fontSize, minHeight)),
    });
  }, [fontSize, minHeight]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: wrapCompRef.current.reconfigure(wordWrap ? EditorView.lineWrapping : []),
    });
  }, [wordWrap]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full min-w-0 max-w-full overflow-hidden rounded-b-xl border-t border-border"
    />
  );
}
