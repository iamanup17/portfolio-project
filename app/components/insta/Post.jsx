"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Download,
  Undo,
  Redo,
  Type,
  Palette,
  Sliders,
  Move,
  Image as ImageIcon,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Plus,
  Trash2,
  Check,
  GripHorizontal,
  Square,
  Crop,
  Menu,
  X,
  RefreshCw,
} from "lucide-react";

const InstagramPostGenerator = () => {
  const [image, setImage] = useState(null);
  const [gradient, setGradient] = useState({
    type: "linear",
    position: "bottom",
    opacity: 0.6,
    x: 0,
    y: 0,
  });
  const [texts, setTexts] = useState([]);
  const [selectedTextId, setSelectedTextId] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [draggedTextId, setDraggedTextId] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [editingWord, setEditingWord] = useState(null);
  const [showWordEditor, setShowWordEditor] = useState(false);
  const [resizingTextId, setResizingTextId] = useState(null);
  const [resizeStart, setResizeStart] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });
  const [canvasSize, setCanvasSize] = useState({ width: 1080, height: 1080 });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileView, setMobileView] = useState("canvas"); // 'canvas' or 'tools'

  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const imageRef = useRef(null);

  // Instagram size options
  const instagramSizes = [
    { name: "Square Post", width: 1080, height: 1080, aspect: "1:1" },
    { name: "Portrait Post", width: 1080, height: 1350, aspect: "4:5" },
    { name: "Landscape Post", width: 1080, height: 566, aspect: "1.91:1" },
    { name: "Story", width: 1080, height: 1920, aspect: "9:16" },
  ];

  // Check if mobile device
  const isMobile = () => {
    if (typeof window === "undefined") return false;
    return window?.innerWidth < 768;
  };

  // Handle mobile view toggle
  const toggleMobileView = () => {
    setMobileView(mobileView === "canvas" ? "tools" : "canvas");
  };

  // Save state to history
  const saveToHistory = useCallback(
    (newState) => {
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(newState);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    },
    [history, historyIndex]
  );

  // Undo/Redo
  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      const prevState = history[historyIndex - 1];
      setImage(prevState.image);
      setGradient(prevState.gradient);
      setTexts(prevState.texts);
      setSelectedTextId(prevState.selectedTextId);
      setCanvasSize(prevState.canvasSize);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      const nextState = history[historyIndex + 1];
      setImage(nextState.image);
      setGradient(nextState.gradient);
      setTexts(nextState.texts);
      setSelectedTextId(nextState.selectedTextId);
      setCanvasSize(nextState.canvasSize);
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === "z") {
          e.preventDefault();
          if (e.shiftKey) {
            redo();
          } else {
            undo();
          }
        } else if (e.key === "y") {
          e.preventDefault();
          redo();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo]);

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newState = {
          image: e.target.result,
          gradient,
          texts,
          selectedTextId,
          canvasSize,
        };
        saveToHistory(newState);
        setImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Remove image
  const removeImage = () => {
    const newState = {
      image: null,
      gradient,
      texts,
      selectedTextId,
      canvasSize,
    };
    saveToHistory(newState);
    setImage(null);
    // Also remove all texts since they are on the image
    setTexts([]);
    setSelectedTextId(null);
  };

  // Set canvas size
  const setCanvasSizeHandler = (size) => {
    const newState = {
      image,
      gradient,
      texts,
      selectedTextId,
      canvasSize: size,
    };
    saveToHistory(newState);
    setCanvasSize(size);
  };

  // Add new text
  const addText = () => {
    const newText = {
      id: Date.now(),
      content: "Your text here",
      x: 50,
      y: 50,
      width: 200,
      height: 80,
      fontSize: 24,
      fontFamily: "Arial",
      fontWeight: "normal",
      fontStyle: "normal",
      textDecoration: "none",
      color: "#ffffff",
      backgroundColor: "transparent",
      textAlign: "left",
      letterSpacing: 0,
      lineHeight: 1.2,
      words: [
        {
          id: "word-1",
          text: "Your",
          styles: {
            fontSize: 24,
            fontFamily: "Arial",
            fontWeight: "normal",
            fontStyle: "normal",
            textDecoration: "none",
            color: "#ffffff",
            backgroundColor: "transparent",
            letterSpacing: 0,
            lineHeight: 1.2,
          },
        },
        {
          id: "word-2",
          text: " ",
          styles: {
            fontSize: 24,
            fontFamily: "Arial",
            fontWeight: "normal",
            fontStyle: "normal",
            textDecoration: "none",
            color: "#ffffff",
            backgroundColor: "transparent",
            letterSpacing: 0,
            lineHeight: 1.2,
          },
        },
        {
          id: "word-3",
          text: "text",
          styles: {
            fontSize: 24,
            fontFamily: "Arial",
            fontWeight: "normal",
            fontStyle: "normal",
            textDecoration: "none",
            color: "#ffffff",
            backgroundColor: "transparent",
            letterSpacing: 0,
            lineHeight: 1.2,
          },
        },
        {
          id: "word-4",
          text: " ",
          styles: {
            fontSize: 24,
            fontFamily: "Arial",
            fontWeight: "normal",
            fontStyle: "normal",
            textDecoration: "none",
            color: "#ffffff",
            backgroundColor: "transparent",
            letterSpacing: 0,
            lineHeight: 1.2,
          },
        },
        {
          id: "word-5",
          text: "here",
          styles: {
            fontSize: 24,
            fontFamily: "Arial",
            fontWeight: "normal",
            fontStyle: "normal",
            textDecoration: "none",
            color: "#ffffff",
            backgroundColor: "transparent",
            letterSpacing: 0,
            lineHeight: 1.2,
          },
        },
      ],
    };
    const new_texts = [...texts, newText];
    const newState = {
      image,
      gradient,
      texts: new_texts,
      selectedTextId: newText.id,
      canvasSize,
    };
    saveToHistory(newState);
    setTexts(new_texts);
    setSelectedTextId(newText.id);
  };

  // Update text content with proper word splitting - Fixed for copy/paste and line wrapping
  const updateTextContent = (id, content) => {
    const updatedTexts = texts.map((text) => {
      if (text.id === id) {
        // Split content into words and spaces while preserving all spacing
        // This regex splits on whitespace but keeps the whitespace as separate tokens
        const tokens = content.match(/(\S+|\s+)/g) || [];
        const words = tokens.map((token, index) => ({
          id: `word-${index}`,
          text: token,
          styles: text.words[index]?.styles || {
            fontSize: text.fontSize,
            fontFamily: text.fontFamily,
            fontWeight: text.fontWeight,
            fontStyle: text.fontStyle,
            textDecoration: text.textDecoration,
            color: text.color,
            backgroundColor: text.backgroundColor,
            letterSpacing: text.letterSpacing,
            lineHeight: text.lineHeight,
          },
        }));
        return { ...text, content, words };
      }
      return text;
    });
    const newState = {
      image,
      gradient,
      texts: updatedTexts,
      selectedTextId,
      canvasSize,
    };
    saveToHistory(newState);
    setTexts(updatedTexts);
  };

  // Update text style
  //   const updateTextStyle = (id, style) => {
  //     const updatedTexts = texts.map((text) => {
  //       if (text.id === id) {
  //         // Update the main text properties
  //         const updatedText = { ...text, ...style };

  //         // Update all words to inherit the new styles (unless they have custom styles)
  //         const updatedWords = text.words.map((word) => {
  //           // Only update words that haven't been individually styled
  //           const isDefaultStyled =
  //             word.styles.fontSize === text.fontSize &&
  //             word.styles.fontFamily === text.fontFamily &&
  //             word.styles.fontWeight === text.fontWeight &&
  //             word.styles.fontStyle === text.fontStyle &&
  //             word.styles.textDecoration === text.textDecoration &&
  //             word.styles.color === text.color &&
  //             word.styles.letterSpacing === text.letterSpacing &&
  //             word.styles.lineHeight === text.lineHeight;

  //           if (isDefaultStyled) {
  //             return {
  //               ...word,
  //               styles: { ...word.styles, ...style },
  //             };
  //           }
  //           return word;
  //         });

  //         return { ...updatedText, words: updatedWords };
  //       }
  //       return text;
  //     });
  //     const newState = {
  //       image,
  //       gradient,
  //       texts: updatedTexts,
  //       selectedTextId,
  //       canvasSize,
  //     };
  //     saveToHistory(newState);
  //     setTexts(updatedTexts);
  //   };

  const updateTextStyle = (id, style) => {
    const updatedTexts = texts.map((text) => {
      if (text.id === id) {
        // Update the main text properties
        const updatedText = { ...text, ...style };

        // Always update all words with the new style (unless the word has a custom override for that property)
        const updatedWords = text.words.map((word) => {
          return {
            ...word,
            styles: {
              ...word.styles,
              ...Object.fromEntries(
                Object.entries(style).map(([k, v]) =>
                  // Only override if the word doesn't have a custom value for this property
                  word.styles[k] === text[k] ? [k, v] : [k, word.styles[k]]
                )
              ),
            },
          };
        });

        return { ...updatedText, words: updatedWords };
      }
      return text;
    });
    const newState = {
      image,
      gradient,
      texts: updatedTexts,
      selectedTextId,
      canvasSize,
    };
    saveToHistory(newState);
    setTexts(updatedTexts);
  };

  // Update word style
  const updateWordStyle = (textId, wordId, style) => {
    const updatedTexts = texts.map((text) => {
      if (text.id === textId) {
        const updatedWords = text.words.map((word) => {
          if (word.id === wordId) {
            return { ...word, styles: { ...word.styles, ...style } };
          }
          return word;
        });
        return { ...text, words: updatedWords };
      }
      return text;
    });
    const newState = {
      image,
      gradient,
      texts: updatedTexts,
      selectedTextId,
      canvasSize,
    };
    saveToHistory(newState);
    setTexts(updatedTexts);
  };

  // Delete text
  const deleteText = (id) => {
    const updatedTexts = texts.filter((text) => text.id !== id);
    const newState = {
      image,
      gradient,
      texts: updatedTexts,
      selectedTextId: null,
      canvasSize,
    };
    saveToHistory(newState);
    setTexts(updatedTexts);
    setSelectedTextId(null);
  };

  // Handle drag start
  const handleDragStart = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const text = texts.find((t) => t.id === id);
    if (text) {
      setDragOffset({
        x: x - text.x,
        y: y - text.y,
      });
      setDraggedTextId(id);
    }
  };

  // Handle resize start
  const handleResizeStart = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = canvasRef.current.getBoundingClientRect();
    const text = texts.find((t) => t.id === id);
    if (text) {
      setResizeStart({
        x: e.clientX,
        y: e.clientY,
        width: text.width,
        height: text.height,
      });
      setResizingTextId(id);
    }
  };

  // Handle drag move
  const handleDragMove = useCallback(
    (e) => {
      if (draggedTextId) {
        const rect = canvasRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left - dragOffset.x;
        const y = e.clientY - rect.top - dragOffset.y;

        const updatedTexts = texts.map((text) => {
          if (text.id === draggedTextId) {
            return {
              ...text,
              x: Math.max(0, Math.min(x, rect.width - 50)),
              y: Math.max(0, Math.min(y, rect.height - 30)),
            };
          }
          return text;
        });
        setTexts(updatedTexts);
      }
    },
    [draggedTextId, dragOffset, texts]
  );

  // Handle resize move
  const handleResizeMove = useCallback(
    (e) => {
      if (resizingTextId) {
        const deltaX = e.clientX - resizeStart.x;
        const deltaY = e.clientY - resizeStart.y;

        const updatedTexts = texts.map((text) => {
          if (text.id === resizingTextId) {
            const newWidth = Math.max(100, resizeStart.width + deltaX);
            const newHeight = Math.max(50, resizeStart.height + deltaY);
            return {
              ...text,
              width: newWidth,
              height: newHeight,
            };
          }
          return text;
        });
        setTexts(updatedTexts);
      }
    },
    [resizingTextId, resizeStart, texts]
  );

  // Handle drag end
  const handleDragEnd = useCallback(() => {
    if (draggedTextId || resizingTextId) {
      const newState = { image, gradient, texts, selectedTextId, canvasSize };
      saveToHistory(newState);
      setDraggedTextId(null);
      setResizingTextId(null);
    }
  }, [
    draggedTextId,
    resizingTextId,
    image,
    gradient,
    texts,
    selectedTextId,
    canvasSize,
    saveToHistory,
  ]);

  // Add event listeners for dragging and resizing
  useEffect(() => {
    if (draggedTextId || resizingTextId) {
      document.addEventListener("mousemove", handleDragMove);
      document.addEventListener("mousemove", handleResizeMove);
      document.addEventListener("mouseup", handleDragEnd);
      return () => {
        document.removeEventListener("mousemove", handleDragMove);
        document.removeEventListener("mousemove", handleResizeMove);
        document.removeEventListener("mouseup", handleDragEnd);
      };
    }
  }, [
    draggedTextId,
    resizingTextId,
    handleDragMove,
    handleResizeMove,
    handleDragEnd,
  ]);

  // Download image
  const downloadImage = () => {
    if (!image) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      canvas.width = canvasSize.width;
      canvas.height = canvasSize.height;

      // Draw white background to avoid grid pattern
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw image (cover fit)
      const scale = Math.max(
        canvas.width / img.width,
        canvas.height / img.height
      );
      const x = canvas.width / 2 - (img.width / 2) * scale;
      const y = canvas.height / 2 - (img.height / 2) * scale;

      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);

      // Draw gradient with correct positioning
      let gradientObj;
      if (gradient.type === "linear") {
        let x1 = 0,
          y1 = 0,
          x2 = 0,
          y2 = 0;
        switch (gradient.position) {
          case "top":
            x1 = 0;
            y1 = 0;
            x2 = 0;
            y2 = canvas.height;
            break;
          case "bottom":
            x1 = 0;
            y1 = canvas.height;
            x2 = 0;
            y2 = 0;
            break;
          case "left":
            x1 = 0;
            y1 = 0;
            x2 = canvas.width;
            y2 = 0;
            break;
          case "right":
            x1 = canvas.width;
            y1 = 0;
            x2 = 0;
            y2 = 0;
            break;
          default:
            x1 = 0;
            y1 = canvas.height;
            x2 = 0;
            y2 = 0;
        }
        gradientObj = ctx.createLinearGradient(x1, y1, x2, y2);
        gradientObj.addColorStop(0, `rgba(0, 0, 0, ${gradient.opacity})`);
        gradientObj.addColorStop(1, `rgba(0, 0, 0, 0)`);
      } else {
        gradientObj = ctx.createRadialGradient(
          canvas.width / 2,
          canvas.height / 2,
          0,
          canvas.width / 2,
          canvas.height / 2,
          Math.max(canvas.width, canvas.height) / 2
        );
        gradientObj.addColorStop(0, `rgba(0, 0, 0, ${gradient.opacity})`);
        gradientObj.addColorStop(1, `rgba(0, 0, 0, 0)`);
      }
      ctx.fillStyle = gradientObj;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw texts with accurate positioning
      texts.forEach((text) => {
        // Calculate exact scale ratio
        const canvasElement = canvasRef.current;
        const scaleX = canvas.width / canvasElement.clientWidth;
        const scaleY = canvas.height / canvasElement.clientHeight;

        // Draw text without clipping first to ensure visibility
        let currentX = text.x * scaleX;
        const currentY = text.y * scaleY;
        let currentLineY = currentY;

        // Keep track of line height for proper spacing
        let maxLineHeight = 0;

        text.words.forEach((word, index) => {
          const styles = word.styles;
          let fontString = "";

          // Build font string properly
          if (styles.fontStyle === "italic") {
            fontString += "italic ";
          }
          if (styles.fontWeight === "bold") {
            fontString += "bold ";
          }
          fontString += `${styles.fontSize * scaleX}px ${styles.fontFamily}`;

          ctx.font = fontString;
          ctx.fillStyle = styles.color;

          // Update max line height
          const wordHeight = styles.fontSize * scaleY;
          maxLineHeight = Math.max(maxLineHeight, wordHeight);

          const wordWidth = ctx.measureText(word.text).width;

          // Check if word fits in current line (but allow spaces to be on new line)
          if (
            currentX + wordWidth > (text.x + text.width) * scaleX &&
            word.text.trim() !== "" &&
            index > 0
          ) {
            // Move to next line
            currentX = text.x * scaleX;
            // currentLineY += maxLineHeight * styles.lineHeight * scaleY;

            currentLineY += styles.fontSize * styles.lineHeight * scaleY;
            maxLineHeight = wordHeight; // Reset for new line
          }

          // Handle text decoration
          if (styles.textDecoration === "underline") {
            // Draw text first
            // ctx.fillText(word.text, currentX, currentLineY);

            ctx.fillText(word.text, currentX, currentLineY + styles.fontSize * scaleY);

            // Then draw underline
            // const underlineY = currentLineY + styles.fontSize * scaleY + 2;

            const underlineY = currentLineY + styles.fontSize * scaleY * 1.1;
            ctx.beginPath();
            ctx.moveTo(currentX, underlineY);
            ctx.lineTo(currentX + wordWidth, underlineY);
            ctx.strokeStyle = styles.color;
            ctx.lineWidth = 1;
            ctx.stroke();
          } else {
            // ctx.fillText(word.text, currentX, currentLineY);
            ctx.fillText(word.text, currentX, currentLineY + styles.fontSize * scaleY);
          }

          // Apply letter spacing
          const letterSpacing = styles.letterSpacing * scaleX;
          currentX += wordWidth + letterSpacing;
        });
      });

      // Download
      const link = document.createElement("a");
      link.download = "instagram-post.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    };

    img.src = image;
  };

  const selectedText = texts.find((t) => t.id === selectedTextId);

  // Get the effective color for the text styling panel
  const getEffectiveTextColor = () => {
    if (!selectedText) return "#ffffff";

    // Return the main text color
    return selectedText.color || "#ffffff";
  };

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        isMobile() &&
        sidebarOpen &&
        !e.target.closest(".sidebar") &&
        !e.target.closest(".sidebar-toggle")
      ) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [sidebarOpen]);

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden">
      {/* Header */}
      <header className="bg-white shadow-sm border-b z-10">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-2 rounded-lg">
                <ImageIcon className="text-white" size={20} />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">
                  Instagram Post Generator
                </h1>
                <p className="text-xs text-gray-600 hidden sm:block">
                  Create stunning posts
                </p>
              </div>
            </div>

            {/* Mobile view toggle */}
            <div className="flex items-center space-x-2">
              {isMobile() && (
                <button
                  onClick={toggleMobileView}
                  className="sm:hidden p-2 bg-gray-100 rounded-lg"
                >
                  {mobileView === "canvas" ? (
                    <Sliders size={20} />
                  ) : (
                    <Crop size={20} />
                  )}
                </button>
              )}

              <button
                onClick={undo}
                disabled={historyIndex <= 0}
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Undo size={20} />
              </button>
              <button
                onClick={redo}
                disabled={historyIndex >= history.length - 1}
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Redo size={20} />
              </button>
              <button
                onClick={downloadImage}
                disabled={!image}
                className="p-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Download size={20} />
              </button>

              {/* Mobile menu toggle */}
              {isMobile() && (
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="p-2 bg-gray-100 rounded-lg sidebar-toggle"
                >
                  {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Canvas Size Selector */}
      {isMobile() && (
        <div className="bg-white border-b px-4 py-3">
          <div className="flex flex-wrap gap-2">
            {instagramSizes.map((size, index) => (
              <button
                key={index}
                onClick={() => setCanvasSizeHandler(size)}
                className={`px-3 py-1 rounded-lg text-xs transition-colors ${
                  canvasSize.width === size.width &&
                  canvasSize.height === size.height
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {size.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex h-[calc(100vh-120px)]">
        {/* Main Canvas - Mobile responsive */}
        <div
          className={`${
            isMobile()
              ? mobileView === "canvas"
                ? "block"
                : "hidden"
              : "flex-1"
          } ${!isMobile() ? "pr-4" : ""}`}
        >
          <div className="bg-white rounded-lg shadow-lg p-4 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Design Canvas
                </h2>
                <p className="text-xs text-gray-500">
                  {canvasSize.width} × {canvasSize.height}
                </p>
              </div>
              {!isMobile() && (
                <div className="flex items-center space-x-2">
                  {image && (
                    <button
                      onClick={removeImage}
                      className="flex items-center space-x-1 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                    >
                      <RefreshCw size={16} />
                      <span>Change Image</span>
                    </button>
                  )}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center space-x-2 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                  >
                    <Upload size={16} />
                    <span>{image ? "Replace" : "Upload"}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Desktop Canvas Size Selector */}
            {!isMobile() && (
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {instagramSizes.map((size, index) => (
                    <button
                      key={index}
                      onClick={() => setCanvasSizeHandler(size)}
                      className={`flex items-center space-x-1 px-2 py-1 rounded-lg text-xs transition-colors ${
                        canvasSize.width === size.width &&
                        canvasSize.height === size.height
                          ? "bg-blue-500 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <Square size={12} />
                      <span>{size.name}</span>
                      <span>({size.aspect})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              <div
                ref={canvasRef}
                className="relative mx-auto bg-gray-100 rounded-lg overflow-hidden border-2 border-dashed border-gray-300"
                style={{
                  width: "100%",
                  maxWidth: 600,
                  aspectRatio: `${canvasSize.width} / ${canvasSize.height}`,
                  minHeight: 240,
                  height: "auto",
                }}
              >
                {!image && (
                  <div className="text-center p-4">
                    <Upload size={32} className="text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm mb-3">
                      Upload an image to start
                    </p>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                    >
                      Choose Image
                    </button>
                  </div>
                )}

                {image && (
                  <img
                    src={image}
                    alt="Uploaded"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      zIndex: 0,
                      pointerEvents: "none",
                      userSelect: "none",
                    }}
                    draggable={false}
                  />
                )}

                {image && (
                  <>
                    {/* Gradient Overlay - Fixed positioning */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          gradient.type === "linear"
                            ? (() => {
                                switch (gradient.position) {
                                  case "top":
                                    return `linear-gradient(to bottom, rgba(0,0,0,${gradient.opacity}) 0%, rgba(0,0,0,0) 100%)`;
                                  case "bottom":
                                    return `linear-gradient(to top, rgba(0,0,0,${gradient.opacity}) 0%, rgba(0,0,0,0) 100%)`;
                                  case "left":
                                    return `linear-gradient(to right, rgba(0,0,0,${gradient.opacity}) 0%, rgba(0,0,0,0) 100%)`;
                                  case "right":
                                    return `linear-gradient(to left, rgba(0,0,0,${gradient.opacity}) 0%, rgba(0,0,0,0) 100%)`;
                                  default:
                                    return `linear-gradient(to top, rgba(0,0,0,${gradient.opacity}) 0%, rgba(0,0,0,0) 100%)`;
                                }
                              })()
                            : `radial-gradient(circle, rgba(0,0,0,${gradient.opacity}) 0%, rgba(0,0,0,0) 100%)`,
                      }}
                    />

                    {/* Text Elements */}
                    {texts.map((text) => (
                      <div
                        key={text.id}
                        className={`absolute cursor-move select-none ${
                          selectedTextId === text.id
                            ? "ring-2 ring-blue-500"
                            : ""
                        }`}
                        style={{
                          left: `${text.x}px`,
                          top: `${text.y}px`,
                          width: `${text.width}px`,
                          height: `${text.height}px`,
                        }}
                        onMouseDown={(e) => handleDragStart(e, text.id)}
                        onClick={() => setSelectedTextId(text.id)}
                      >
                        {/* Text Content Area */}
                        <div
                          className="w-full h-full relative"
                          style={{
                            textAlign: text.textAlign,
                            backgroundColor:
                              text.backgroundColor !== "transparent"
                                ? text.backgroundColor
                                : "transparent",
                          }}
                        >
                          <div
                            className="w-full h-full p-2 overflow-hidden"
                            style={{
                              fontSize: `${text.fontSize}px`,
                              fontFamily: text.fontFamily,
                              fontWeight: text.fontWeight,
                              fontStyle: text.fontStyle,
                              color: text.color,
                              letterSpacing: `${text.letterSpacing}px`,
                              lineHeight: text.lineHeight,
                              wordWrap: "break-word",
                              whiteSpace: "pre-wrap",
                            }}
                          >
                            {text.words.map((word, index) => {
                              const styles = word.styles;
                              let wordStyle = {
                                fontSize: `${styles.fontSize}px`,
                                fontFamily: styles.fontFamily,
                                fontWeight: styles.fontWeight,
                                fontStyle: styles.fontStyle,
                                color: styles.color,
                                backgroundColor: styles.backgroundColor,
                                letterSpacing: `${styles.letterSpacing || 0}px`,
                                lineHeight: styles.lineHeight || 1.2,
                                whiteSpace: "pre-wrap",
                              };

                              if (styles.textDecoration === "underline") {
                                wordStyle.textDecoration = "underline";
                              }

                              return (
                                <span
                                  key={word.id}
                                  className="inline cursor-pointer hover:ring-1 hover:ring-yellow-400 rounded"
                                  style={wordStyle}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setEditingWord({
                                      textId: text.id,
                                      wordId: word.id,
                                      word,
                                    });
                                    setShowWordEditor(true);
                                    if (isMobile()) {
                                      setMobileView("tools");
                                    }
                                  }}
                                >
                                  {word.text}
                                </span>
                              );
                            })}
                          </div>

                          {/* Resize Handle */}
                          {selectedTextId === text.id && (
                            <div
                              className="absolute bottom-0 right-0 w-3 h-3 bg-blue-500 cursor-se-resize rounded-br"
                              onMouseDown={(e) => handleResizeStart(e, text.id)}
                            >
                              <GripHorizontal
                                size={10}
                                className="text-white mx-auto mt-0.5"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* Mobile image controls */}
              {isMobile() && image && (
                <div className="mt-3 flex justify-center">
                  <button
                    onClick={removeImage}
                    className="flex items-center space-x-1 px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-xs"
                  >
                    <RefreshCw size={14} />
                    <span>Change Image</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar - Mobile responsive */}
        <div
          className={`${
            isMobile()
              ? sidebarOpen || mobileView === "tools"
                ? "block absolute inset-0 z-20 bg-white"
                : "hidden"
              : "w-80"
          } overflow-y-auto`}
        >
          <div className={`${isMobile() ? "p-4" : "space-y-4 pb-4"}`}>
            {/* Mobile header for sidebar */}
            {isMobile() && (
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Tools</h2>
                <button
                  onClick={() => {
                    setSidebarOpen(false);
                    setMobileView("canvas");
                  }}
                  className="p-2"
                >
                  <X size={20} />
                </button>
              </div>
            )}

            {/* Add Text */}
            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="text-md font-semibold text-gray-800 mb-3 flex items-center">
                <Plus size={16} className="mr-2" />
                Add Content
              </h3>
              <button
                onClick={addText}
                disabled={!image}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
              >
                <Type size={16} />
                <span>Add Text</span>
              </button>
            </div>

            {/* Gradient Controls */}
            {image && (
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="text-md font-semibold text-gray-800 mb-3 flex items-center">
                  <Sliders size={16} className="mr-2" />
                  Gradient Overlay
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Type
                    </label>
                    <select
                      value={gradient.type}
                      onChange={(e) => {
                        const newGradient = {
                          ...gradient,
                          type: e.target.value,
                        };
                        const newState = {
                          image,
                          gradient: newGradient,
                          texts,
                          selectedTextId,
                          canvasSize,
                        };
                        saveToHistory(newState);
                        setGradient(newGradient);
                      }}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="linear">Linear</option>
                      <option value="radial">Radial</option>
                    </select>
                  </div>

                  {gradient.type === "linear" && (
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Position
                      </label>
                      <select
                        value={gradient.position}
                        onChange={(e) => {
                          const newGradient = {
                            ...gradient,
                            position: e.target.value,
                          };
                          const newState = {
                            image,
                            gradient: newGradient,
                            texts,
                            selectedTextId,
                            canvasSize,
                          };
                          saveToHistory(newState);
                          setGradient(newGradient);
                        }}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="top">Top</option>
                        <option value="bottom">Bottom</option>
                        <option value="left">Left</option>
                        <option value="right">Right</option>
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Opacity: {Math.round(gradient.opacity * 100)}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={gradient.opacity}
                      onChange={(e) => {
                        const newGradient = {
                          ...gradient,
                          opacity: parseFloat(e.target.value),
                        };
                        const newState = {
                          image,
                          gradient: newGradient,
                          texts,
                          selectedTextId,
                          canvasSize,
                        };
                        saveToHistory(newState);
                        setGradient(newGradient);
                      }}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Text Styling */}
            {selectedText && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-lg shadow p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-md font-semibold text-gray-800 flex items-center">
                    <Type size={16} className="mr-2" />
                    Text Styling
                  </h3>
                  <button
                    onClick={() => deleteText(selectedText.id)}
                    className="text-red-500 hover:text-red-700 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Text Content
                    </label>
                    <textarea
                      value={selectedText.content}
                      onChange={(e) =>
                        updateTextContent(selectedText.id, e.target.value)
                      }
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent resize-none"
                      rows="2"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Font Size
                      </label>
                      <input
                        type="number"
                        value={selectedText.fontSize}
                        onChange={(e) =>
                          updateTextStyle(selectedText.id, {
                            fontSize: parseInt(e.target.value),
                          })
                        }
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Font
                      </label>
                      <select
                        value={selectedText.fontFamily}
                        onChange={(e) =>
                          updateTextStyle(selectedText.id, {
                            fontFamily: e.target.value,
                          })
                        }
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="Arial">Arial</option>
                        <option value="Helvetica">Helvetica</option>
                        <option value="Times New Roman">Times NR</option>
                        <option value="Georgia">Georgia</option>
                        <option value="Verdana">Verdana</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Letter Spacing
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={selectedText.letterSpacing}
                        onChange={(e) =>
                          updateTextStyle(selectedText.id, {
                            letterSpacing: parseFloat(e.target.value),
                          })
                        }
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Line Height
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        min="0.5"
                        max="3"
                        value={selectedText.lineHeight}
                        onChange={(e) =>
                          updateTextStyle(selectedText.id, {
                            lineHeight: parseFloat(e.target.value),
                          })
                        }
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Text Color
                    </label>
                    <input
                      type="color"
                      value={getEffectiveTextColor()}
                      onChange={(e) =>
                        updateTextStyle(selectedText.id, {
                          color: e.target.value,
                        })
                      }
                      className="w-full h-8 border border-gray-300 rounded cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-4 gap-1">
                    <button
                      onClick={() =>
                        updateTextStyle(selectedText.id, {
                          fontWeight:
                            selectedText.fontWeight === "bold"
                              ? "normal"
                              : "bold",
                        })
                      }
                      className={`p-2 rounded border flex items-center justify-center ${
                        selectedText.fontWeight === "bold"
                          ? "bg-blue-500 text-white border-blue-500"
                          : "bg-white border-gray-300"
                      }`}
                      title="Bold"
                    >
                      <Bold size={14} />
                    </button>
                    <button
                      onClick={() =>
                        updateTextStyle(selectedText.id, {
                          fontStyle:
                            selectedText.fontStyle === "italic"
                              ? "normal"
                              : "italic",
                        })
                      }
                      className={`p-2 rounded border flex items-center justify-center ${
                        selectedText.fontStyle === "italic"
                          ? "bg-blue-500 text-white border-blue-500"
                          : "bg-white border-gray-300"
                      }`}
                      title="Italic"
                    >
                      <Italic size={14} />
                    </button>
                    <button
                      onClick={() =>
                        updateTextStyle(selectedText.id, {
                          textDecoration:
                            selectedText.textDecoration === "underline"
                              ? "none"
                              : "underline",
                        })
                      }
                      className={`p-2 rounded border flex items-center justify-center ${
                        selectedText.textDecoration === "underline"
                          ? "bg-blue-500 text-white border-blue-500"
                          : "bg-white border-gray-300"
                      }`}
                      title="Underline"
                    >
                      <Underline size={14} />
                    </button>
                    <button
                      onClick={() => {
                        const align =
                          selectedText.textAlign === "left"
                            ? "center"
                            : selectedText.textAlign === "center"
                            ? "right"
                            : "left";
                        updateTextStyle(selectedText.id, { textAlign: align });
                      }}
                      className="p-2 rounded border bg-white border-gray-300 flex items-center justify-center"
                      title="Text Align"
                    >
                      {selectedText.textAlign === "left" && (
                        <AlignLeft size={14} />
                      )}
                      {selectedText.textAlign === "center" && (
                        <AlignCenter size={14} />
                      )}
                      {selectedText.textAlign === "right" && (
                        <AlignRight size={14} />
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Word Styling */}
            <AnimatePresence>
              {showWordEditor && editingWord && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-lg shadow p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-md font-semibold text-gray-800">
                      Word Styling
                    </h3>
                    <button
                      onClick={() => setShowWordEditor(false)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <Check size={16} />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Word: "{editingWord.word.text}"
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Font Size
                        </label>
                        <input
                          type="number"
                          value={editingWord.word.styles.fontSize}
                          onChange={(e) =>
                            updateWordStyle(
                              editingWord.textId,
                              editingWord.wordId,
                              { fontSize: parseInt(e.target.value) }
                            )
                          }
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Font
                        </label>
                        <select
                          value={editingWord.word.styles.fontFamily}
                          onChange={(e) =>
                            updateWordStyle(
                              editingWord.textId,
                              editingWord.wordId,
                              { fontFamily: e.target.value }
                            )
                          }
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="Arial">Arial</option>
                          <option value="Helvetica">Helvetica</option>
                          <option value="Times New Roman">Times NR</option>
                          <option value="Georgia">Georgia</option>
                          <option value="Verdana">Verdana</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Letter Spacing
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          value={editingWord.word.styles.letterSpacing}
                          onChange={(e) =>
                            updateWordStyle(
                              editingWord.textId,
                              editingWord.wordId,
                              { letterSpacing: parseFloat(e.target.value) }
                            )
                          }
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Line Height
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          min="0.5"
                          max="3"
                          value={editingWord.word.styles.lineHeight}
                          onChange={(e) =>
                            updateWordStyle(
                              editingWord.textId,
                              editingWord.wordId,
                              { lineHeight: parseFloat(e.target.value) }
                            )
                          }
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Text Color
                      </label>
                      <input
                        type="color"
                        value={editingWord.word.styles.color}
                        onChange={(e) =>
                          updateWordStyle(
                            editingWord.textId,
                            editingWord.wordId,
                            { color: e.target.value }
                          )
                        }
                        className="w-full h-8 border border-gray-300 rounded cursor-pointer"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-1">
                      <button
                        onClick={() =>
                          updateWordStyle(
                            editingWord.textId,
                            editingWord.wordId,
                            {
                              fontWeight:
                                editingWord.word.styles.fontWeight === "bold"
                                  ? "normal"
                                  : "bold",
                            }
                          )
                        }
                        className={`p-2 rounded border flex items-center justify-center ${
                          editingWord.word.styles.fontWeight === "bold"
                            ? "bg-blue-500 text-white border-blue-500"
                            : "bg-white border-gray-300"
                        }`}
                        title="Bold"
                      >
                        <Bold size={14} />
                      </button>
                      <button
                        onClick={() =>
                          updateWordStyle(
                            editingWord.textId,
                            editingWord.wordId,
                            {
                              fontStyle:
                                editingWord.word.styles.fontStyle === "italic"
                                  ? "normal"
                                  : "italic",
                            }
                          )
                        }
                        className={`p-2 rounded border flex items-center justify-center ${
                          editingWord.word.styles.fontStyle === "italic"
                            ? "bg-blue-500 text-white border-blue-500"
                            : "bg-white border-gray-300"
                        }`}
                        title="Italic"
                      >
                        <Italic size={14} />
                      </button>
                      <button
                        onClick={() =>
                          updateWordStyle(
                            editingWord.textId,
                            editingWord.wordId,
                            {
                              textDecoration:
                                editingWord.word.styles.textDecoration ===
                                "underline"
                                  ? "none"
                                  : "underline",
                            }
                          )
                        }
                        className={`p-2 rounded border flex items-center justify-center ${
                          editingWord.word.styles.textDecoration === "underline"
                            ? "bg-blue-500 text-white border-blue-500"
                            : "bg-white border-gray-300"
                        }`}
                        title="Underline"
                      >
                        <Underline size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Instructions */}
            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="text-md font-semibold text-gray-800 mb-3">
                How to Use
              </h3>
              <ul className="space-y-2 text-xs text-gray-600">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-1">1.</span>
                  Upload an image
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-1">2.</span>
                  Add and style text
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-1">3.</span>
                  Customize words individually
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-1">4.</span>
                  Drag to reposition
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-1">5.</span>
                  Resize text boxes
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-1">6.</span>
                  Download your post
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstagramPostGenerator;
