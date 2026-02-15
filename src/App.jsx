import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import FolderFileJson from "./FolderJson/Folder.json";
import { Folder } from "./Folders/Folder";

function App() {
  const [activeInputId, setActiveInputId] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [data, setData] = useState(FolderFileJson);
  const [updateValue,setUpdateValue] = useState("")
  const [updateId,setUpdateId] = useState(null)

const addToTree = (tree, folderId, dataAppend) => {
  // Found the folder where we want to add
  if (tree.id === folderId && tree.type === "folder") {
    return {
      ...tree,
      children: [...(tree.children || []), dataAppend],
    };
  }

  //  Traverse children
  if (tree.children) {
    return {
      ...tree,
      children: tree.children.map(child =>
        addToTree(child, folderId, dataAppend)
      ),
    };
  }

  // 📄 File node → unchanged
  return tree;
};

  const handleAddData = (id, type) => {
    let dataEnter = {
      id: Date.now(),
      name: inputValue,
      ...(type === "folder" ? { children: [] } : {}),
      type,
    };
    setData(prev=>addToTree(prev,id,dataEnter))
    setInputValue("")

    setActiveInputId(null)
  };

  const deleteFunction = (id,treeData) =>{
    if(treeData?.id===id){
      return null
    }
    else if(treeData?.children){
    const updatedData =   treeData?.children?.map((child)=>{
      const data = deleteFunction(id,child)
      return data

    }).filter(Boolean)
    return {
      ...treeData,
      children:updatedData
    }
    }
    return treeData
  }

  const handleDelete = (id)=>{
    setData((prev)=>deleteFunction(id,prev))
  }
const editFunctionHere  =(treeData,id)=>{
  if(id===treeData?.id){
    return {
      ...treeData,
      name:updateValue
    }
   
  }
   else if(treeData?.children){
        const updatedata = treeData?.children?.map((child)=>editFunctionHere(child,id))
        return {
          ...treeData,
          children:updatedata

        }
    }
  // else if (treeData?.children) {
  //   return {
  //     ...treeData,
  //     children: treeData.children.map(child =>
  //       editFunctionHere(child, id)  
  //     )
  //   };
  // }
    return treeData
}

  const editFunction = (id)=>{
    setData((prev)=>editFunctionHere(prev,id))
    setUpdateId(null)
    setUpdateValue("")
  }


  return (
    <>
      <Folder
      handleDelete={handleDelete}
        handleAddData={handleAddData}
        FolderFileJson={data}
        inputValue={inputValue}
        setInputValue={setInputValue}
        activeInputId={activeInputId}
        setActiveInputId={setActiveInputId}
        editFunction={editFunction}
        setUpdateId={setUpdateId}
        updateId={updateId}
        setUpdateValue={setUpdateValue}
        updateValue={updateValue}
      />
    </>
  );
}

export default App;
