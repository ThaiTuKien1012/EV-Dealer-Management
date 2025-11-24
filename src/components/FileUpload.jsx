import { useFormContext, useFormState } from 'react-hook-form';
import { FiUpload, FiX } from 'react-icons/fi';
import { useState } from 'react';

const FileUpload = ({
  name,
  label,
  accept,
  multiple = false,
}) => {
  const { register, setValue, watch } = useFormContext();
  const { errors } = useFormState();
  const [dragActive, setDragActive] = useState(false);
  const files = watch(name);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const fileList = multiple ? Array.from(e.dataTransfer.files) : [e.dataTransfer.files[0]];
      setValue(name, multiple ? fileList : fileList[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const fileList = multiple ? Array.from(e.target.files) : e.target.files[0];
      setValue(name, fileList);
    }
  };

  const removeFile = (index) => {
    if (multiple && Array.isArray(files)) {
      const newFiles = files.filter((_, i) => i !== index);
      setValue(name, newFiles);
    } else {
      setValue(name, null);
    }
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          dragActive
            ? 'border-blue-500 bg-blue-50'
            : errors[name]
            ? 'border-red-500'
            : 'border-gray-300'
        }`}
      >
        <input
          type="file"
          {...register(name)}
          onChange={handleChange}
          accept={accept}
          multiple={multiple}
          className="hidden"
          id={name}
        />
        <label htmlFor={name} className="cursor-pointer">
          <FiUpload className="mx-auto mb-2 text-gray-400" size={32} />
          <p className="text-sm text-gray-600">
            Drag and drop files here, or click to browse
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {accept && `Accepted: ${accept}`}
          </p>
        </label>
      </div>

      {files && (
        <div className="mt-4 space-y-2">
          {Array.isArray(files) ? (
            files.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span className="text-sm text-gray-700">{file.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FiX size={18} />
                </button>
              </div>
            ))
          ) : (
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <span className="text-sm text-gray-700">{files.name}</span>
              <button
                type="button"
                onClick={() => removeFile(0)}
                className="text-red-500 hover:text-red-700"
              >
                <FiX size={18} />
              </button>
            </div>
          )}
        </div>
      )}

      {errors[name] && (
        <p className="mt-1 text-sm text-red-500">{errors[name].message}</p>
      )}
    </div>
  );
};

export default FileUpload;

