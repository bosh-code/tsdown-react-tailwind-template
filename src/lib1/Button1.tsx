import React from 'react'

export interface Button1Props {
  type?: 'primary'
}

export const Button1: React.FC<Button1Props> = ({ type }) => {
  return <button className="text-blue-500">my button: type {type}</button>
}
