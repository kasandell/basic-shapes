"use client"
import { useState } from "react";
import { PromptForm } from "./prompt-form";

export function Chat() {
  const [input, setInput] = useState("")
  return (
    <PromptForm input={input} setInput={setInput}/>
  )

}