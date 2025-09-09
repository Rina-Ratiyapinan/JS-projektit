import { Input, Tooltip, Modal } from "antd"
import { FaRegSmileBeam } from 'react-icons/fa';
import { FiActivity, FiSmile } from 'react-icons/fi';
import "emoji-picker-element"
import { useEffect, useRef, useState } from "react"
import { useDetectClickOutside } from "@/hooks/useDetectClickOutside";


const EmojiInput = ({ onChange, ...props }) => {
  const [showEmojis, setShowEmojis] = useState(false)
  const emojisRef = useRef()
  const inputRef = useRef()

  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  function handleEmojisEvent(event) {
    onChange({
      target: {
        value: inputRef.current.input.value + event.detail.unicode
      }
    })
  }

  const ref = useDetectClickOutside({ onTriggered: () => setShowEmojis(false)});
  

  useEffect(() => {
    showEmojis && emojisRef.current.addEventListener('emoji-click', handleEmojisEvent);
    !showEmojis && emojisRef.current?.removeEventListener('emoji-click', handleEmojisEvent);
  }, [showEmojis])

  return (
    //OPTIMIZATION ref logic to be enabled only when emojis list is visible
    <div ref={ref} >
        {showEmojis && <emoji-picker ref={emojisRef} class="light"></emoji-picker>}
      <Input
        ref={inputRef}
        {...props}
        style={{paddingRight:'20px'}}
        onChange={e => onChange(e)}
        suffix={
          !window.isMobile && <Tooltip title="Emojis">
            <div onClick={() => setShowEmojis(!showEmojis)}
              style={{ position: 'absolute', right: 0, top: 1, cursor: 'pointer' }}>
              <FiSmile size={28} style={{ strokeWidth: 1 }} />
            </div>
          </Tooltip>
        }
      />
    
    </div>
  )
}


export default EmojiInput
