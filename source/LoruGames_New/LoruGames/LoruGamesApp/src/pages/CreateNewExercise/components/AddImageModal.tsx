import './AddImageModal.less';

import { Button, message, Modal } from 'antd';
import React, { useRef, useState } from 'react';
import CanvasDraw from 'react-canvas-draw';
import { connect, FormattedMessage } from 'umi';

import request from '@/utils/request';
import { EditOutlined, ExpandAltOutlined } from '@ant-design/icons';

import ImageCropper from './ImageCropper';

import type { ConnectState } from '@/models/connect';
import type { CurrentUser } from 'umi';

type AddImageModalProps = {
  visible: boolean;
  onCancel: () => void;
  onOk: (imageUrl: string) => void;
  currentUser: CurrentUser;
};
const AddImageModal = ({ visible, onCancel, onOk, currentUser }: AddImageModalProps) => {
  const [imageSrc, setImageSrc] = useState<any>();
  const [cropperOpen, setCropperOpen] = useState(false);
  const [imageSize, setImageSize] = useState<{ width: number; height: number }>({
    width: 600,
    height: 300,
  });

  //AI generated
  const resizeImage = (imageDataUrl, maxWidth, maxHeight) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = (maxWidth / width) * height;
          width = maxWidth;
        }

        if (height > maxHeight) {
          width = (maxHeight / height) * width;
          height = maxHeight;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8)); // Adjust quality as needed
      };
      img.src = imageDataUrl;
    });
  };

  const [canvasOpen, setCanvasOpen] = useState(false);
  const canvasRef = useRef(null);
  const [canvasBrushSize, setCanvasBrushSize] = useState(5);
  const [canvasBrushColor, setCanvasBrushColor] = useState('black');
  const setImage = (imageData: string) => {
    setImageSrc(imageData);
    const i = new Image();
    i.src = imageData as string;
    i.onload = () => {
      setImageSize({
        width: i.width,
        height: i.height,
      });
    };
  };
  const handleImageChange = async (e: any) => {
    const file = e.target.files[0];
    const imageDataUrl = await readFile(file);

    const resizedImageDataUrl = await resizeImage(imageDataUrl, 300, 300); // Example max dimensions
    if (typeof resizedImageDataUrl !== 'string') return;
    setImage(resizedImageDataUrl); // Use the resized image
  };
  const handleOkClick = async () => {
    const res = await request.post('/api/exercises/upload-image', {
      data: {
        imageSrc,
      },
    });
    if (res.imageUrl) {
      onOk(res.imageUrl);
    } else {
      message.error('Error ', res.status);
    }
  };

  return (
    <>
      <Modal
        className="add-image-modal"
        open={visible}
        onCancel={onCancel}
        onOk={handleOkClick}
        destroyOnClose
        width={700}
      >
        <h1>
          <FormattedMessage id="component.lorug.question.add-image" />
        </h1>

        <>
          <p>
            <FormattedMessage id="component.lorug.question.info" />
          </p>
          <input
            type="file"
            name="exerciseImage"
            id="file"
            onChange={handleImageChange}
            accept="image/*"
          />
          <Button
            icon={<EditOutlined />}
            style={{ marginLeft: 30 }}
            onClick={() => setCanvasOpen(true)}
          >
            Draw
          </Button>
        </>

        {imageSrc && (
          <>
            <div className="image-preview">
              <img src={imageSrc} />
            </div>
            <div className="image-buttons">
              <Button icon={<ExpandAltOutlined />} onClick={() => setCropperOpen((val) => !val)}>
                <FormattedMessage id="component.lorug.question.crop" />
              </Button>
            </div>
            <div>
              <FormattedMessage id="component.lorug.question.dimensions" />:{' '}
              {imageSize?.width || '?'} x {imageSize?.height || '?'}
            </div>
          </>
        )}
      </Modal>
      {cropperOpen && (
        <ImageCropper
          setOpen={setCropperOpen}
          imageData={imageSrc}
          onOk={(croppedImage: string) => {
            setImage(croppedImage);
            setCropperOpen(false);
          }}
        />
      )}
      <Modal
        open={canvasOpen}
        onCancel={() => setCanvasOpen(false)}
        onOk={() => {
          setImageSrc(canvasRef.current.getDataURL('png', false, '#ffffff'));
          setCanvasOpen(false);
        }}
        destroyOnClose
        width={imageSize.width + 200}
        styles={{
          body: {
            backgroundColor: '#efefef',
          },
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            flexDirection: 'column',
          }}
        >
          <CanvasDraw
            ref={canvasRef}
            style={{ border: '2px dashed lighblue' }}
            canvasHeight={300}
            canvasWidth={600}
            brushRadius={canvasBrushSize}
            brushColor={canvasBrushColor}
            backgroundColor={'#ffffff'}
            lazyRadius={0}
          />
          <div className="canvas-controls">
            Brush size:&nbsp;
            <input
              type="range"
              name="weight"
              id="range_weight"
              defaultValue="5"
              min="1"
              max="20"
              onChange={(e) => setCanvasBrushSize(Number.parseInt(e.target.value))}
            />
            {/* <input
                            value={canvasBrushSize}
                            size={3}
                            onChange={(e) => setCanvasBrushSize(Number.parseInt(e.target.value)) }
                        /> */}
            Brush color:&nbsp;
            <input
              type={'color'}
              defaultValue={canvasBrushColor}
              onChange={(e) => {
                const value = e.target.value;
                setCanvasBrushColor(value);
                // Check if new color is valid color
                // const s = new Option().style;
                // s.color = value;
                // if (s.color === value.toLowerCase()) {   // If value is a valid color
                //     setCanvasBrushColor(value);
                // }
              }}
              size={10}
            />
            <input
              type="button"
              value={'Undo'}
              onClick={() => {
                setImageSrc(canvasRef.current.undo());
              }}
            />
          </div>
        </div>
      </Modal>
    </>
  );
};

function readFile(file: File) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(reader.result), false);
    reader.readAsDataURL(file);
  });
}
export default connect(({ user }: ConnectState) => ({
  currentUser: user.currentUser,
}))(AddImageModal);
