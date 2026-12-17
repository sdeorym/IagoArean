import { FilePond, registerPlugin } from 'react-filepond';

import FilePondPluginImagePreview
  from 'filepond-plugin-image-preview';

import FilePondPluginFileValidateType
  from 'filepond-plugin-file-validate-type';

import 'filepond/dist/filepond.min.css';
import 'filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css';

registerPlugin(
  FilePondPluginImagePreview,
  FilePondPluginFileValidateType
);

function ImageUploader({images, setImages}) {

  return (
    <FilePond
      files={images}
      onupdatefiles={setImages}
      allowMultiple={true}
      acceptedFileTypes={['image/avif', 'image/webp']}
      maxFiles={5}
      labelIdle="Arrastra imagen o <span class='filepond--label-action'>busca el archivo</span>"
      name="images"
    />
  );
}

export default ImageUploader      