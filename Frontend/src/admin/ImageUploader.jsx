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

function ImageUploader() {
  return (
    <FilePond
      allowMultiple={true}
      acceptedFileTypes={['image/png', 'image/jpeg']}
      maxFiles={5}
      server="/api/upload"
      labelIdle="Arrastra imagen o <span class='filepond--label-action'>busca el archivo</span>"
    />
  );
}

export default ImageUploader