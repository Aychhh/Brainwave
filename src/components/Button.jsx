import React from 'react'
import buttonSvg from '../assets/svg/ButtonSvg'

const Button = ({className, href, onClick, children,px, white}) => {
  const Classes =  `button relative inline-flex items-center justify-center h-11 transition-colors hover:text-color-1 ${
    px || "px-7"
  } ${white ? "text-n-8" : "text-n-1"} ${className || ""}`;

  const spanClasses = `relative z-10`

  const renderButton = () => (
    <button className={Classes} onClick={onClick}>
      <span className={spanClasses}>
        {children}
      </span>
      {buttonSvg(white)}
    </button>
  )

  const renderLink = ()  => {
    <a href={href}>
      <span className={spanClasses}>{children}</span>

      {buttonSvg(white)}
    </a>
  };
  return href ? renderLink() : renderButton()
};

export default Button
