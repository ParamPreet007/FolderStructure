import React, { useEffect, useRef, useState } from "react";

export const Folder = ({
  FolderFileJson,
  activeInputId,
  setActiveInputId,
  inputValue,
  setInputValue,
  handleAddData,
  handleDelete,
  editFunction,
  setUpdateId,
  updateId,
  setUpdateValue,
  updateValue,
}) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (activeInputId === FolderFileJson.id) {
      inputRef.current?.focus();
    }
  }, [activeInputId]);

  const [showFiles, setShowFiles] = useState(false);
  const [isFolder, setIsFolder] = useState(false);
  const showFilesFun = (item) => {
    if (item?.type === "folder") {
      setShowFiles(!showFiles);
    }
  };

  const makeFolderAndFile = (e) => {
    e.stopPropagation();

    // If clicking a new folder → reset input
    if (activeInputId !== FolderFileJson.id) {
      setInputValue("");
    }

    setActiveInputId(FolderFileJson.id);
  };
  const editFolderFile = (e) => {
    e.stopPropagation();
    setUpdateValue(FolderFileJson?.name);
    setUpdateId(FolderFileJson?.id);
  };

  return (
    <div className="bgFileFolder">
      <div className="itemRow" onClick={() => showFilesFun(FolderFileJson)}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div>
            {FolderFileJson.type === "folder" ? "📂" : "🗃️"}{" "}
            {updateId === FolderFileJson?.id ? (
              <>
                <input
                  value={updateValue}
                  onKeyDown={(e) => {
                    if (e?.keyCode === 13) {
                      editFunction(FolderFileJson?.id);
                    }
                  }}
                  onBlur={() => {
                    if (updateValue === "") {
                      setUpdateValue(FolderFileJson?.name);
                      editFunction(FolderFileJson?.id);
                    }
                  }}
                  onChange={(e) => {
                    e.stopPropagation();
                    setUpdateValue(e?.target?.value);
                  }}
                />
              </>
            ) : (
              <>{FolderFileJson.name}</>
            )}
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <div
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(FolderFileJson?.id);
              }}
              style={{ border: "1px solid red", padding: "0px 12px" }}
            >
              🗑️ Delete
            </div>
            <div
              onClick={(e) => editFolderFile(e)}
              style={{ border: "1px solid blue", padding: "0px 12px" }}
            >
              ✏️ Edit
            </div>
            {FolderFileJson.type === "folder" && (
              <>
                <div
                  onClick={(e) => {
                    setIsFolder(false);
                    makeFolderAndFile(e);
                  }}
                  style={{ border: "1px solid gray", padding: "0 12px" }}
                >
                  + File
                </div>
                <div
                  onClick={(e) => {
                    setIsFolder(true);
                    makeFolderAndFile(e);
                  }}
                  style={{ border: "1px solid gray", padding: "0 12px" }}
                >
                  + Folder
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ✅ Only ONE input visible */}
      {activeInputId === FolderFileJson.id && (
        <div style={{ padding: "6px 12px" }}>
          <input
          onBlur={()=>setActiveInputId("")}
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e?.keyCode === 13) {
                handleAddData(FolderFileJson?.id, isFolder ? "folder" : "file");
                 if(FolderFileJson?.type==="folder"){
                  setShowFiles(true)
                 }
                
              }
            }}
            style={{
              height: "22px",
              width: "200px",
              borderRadius: "5px",
              border: "1px solid #c8cfca",
            }}
          />
        </div>
      )}

      {FolderFileJson.children?.map((item) => (
        <div
          key={item.id}
          className="children"
          style={{ display: showFiles ? "block" : "none" }}
        >
          <Folder
            handleDelete={handleDelete}
            FolderFileJson={item}
            activeInputId={activeInputId}
            setActiveInputId={setActiveInputId}
            inputValue={inputValue}
            setInputValue={setInputValue}
            handleAddData={handleAddData}
            editFunction={editFunction}
            setUpdateValue={setUpdateValue}
            updateValue={updateValue}
            setUpdateId={setUpdateId}
            updateId={updateId}
          />
        </div>
      ))}
    </div>
  );
};
