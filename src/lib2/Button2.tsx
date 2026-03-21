import React from 'react'

export interface Button2Props {
  type?: 'primary'
}

export const Button2: React.FC<Button2Props> = ({ type }) => {
  return <button className="text-red-500">my button: type {type}</button>
}
