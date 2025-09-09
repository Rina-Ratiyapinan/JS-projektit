import { getCroppedImg } from "@/utils/canvasUtils";
import Modal from "antd/lib/modal/Modal";
import React, { useCallback, useState } from "react";
import Cropper from "react-easy-crop";
import { FormattedMessage } from "umi";

type ImageCropperProps = {
    setOpen: (val: boolean) => void,
    imageData: string,
    onOk: (croppedImage: string) => void,
}

const ImageCropper = ({ setOpen, imageData, onOk }: ImageCropperProps) => {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)

    const onCropComplete = useCallback((croppedArea, croppedPixels) => {
        setCroppedAreaPixels(croppedPixels)
      }, [])

    const handleOkClick = async () => {
        try {
            const croppedImage = await getCroppedImg(imageData, croppedAreaPixels, 0);
            onOk(croppedImage || 'ERROR');
        } catch {
            console.error('Error')
        }
    }
    return (
        <Modal visible onCancel={() => setOpen(false)} onOk={handleOkClick} destroyOnClose
            okText={<FormattedMessage id="component.lorug.question.crop" />}
        >
            <div style={{ minWidth: '40vw', minHeight: '40vh' }}>
                <Cropper
                    image={imageData}
                    crop={crop}
                    minZoom={0.5}
                    restrictPosition={false}
                    onCropChange={setCrop}
                    zoom={zoom}
                    onZoomChange={setZoom}
                    onCropComplete={onCropComplete}
                />
            </div>
        </Modal>
    )
};



export default ImageCropper;