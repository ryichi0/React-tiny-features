import React from 'react'

export default function Input({ type, placeholder, name, defaultvalue, value, className, ...rest }) {

  return (
    <input
      className={`border border-neutral-400 rounded-md py-1 px-4 ${className}`}
      type={type}
      name={name}
      placeholder={placeholder}
      defaultValue={defaultvalue}
      value={value}
      {...rest} />
  )
}
