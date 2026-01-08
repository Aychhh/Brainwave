import React, { useState } from "react";
import { brainwave } from "../assets";
import { navigation } from "../constants";
import { useLocation } from "react-router-dom";
import Button from "./Button";
import MenuSvg from "../assets/svg/MenuSvg";
import { HamburgerMenu } from "./design/Header";

const Header = () => {
  const [sidebar, setSidebar] = useState(false);

  const toggleNavbar = () => {
    if (sidebar) {
      setSidebar(false);
    } else {
      setSidebar(true);
    }
  };
  const handleOnClick = () => {
    setSidebar(false);
  };
  const pathname = useLocation();
  return (
    <div
      className={`fixed top-0 z-50 left-0 w-full  border-b border-n-6 lg:bg-n-8/90 lg:backdrop-blur-sm ${
        sidebar ? "bg-n-8" : "bg-n-8/90 lg:backdrop-blur-sm"
      }`}
    >
      <div className="flex items-center px-5 lg:px-7.5 xl:px-10 max-lg:py-4">
        <a
          href="#hero"
          onClick={handleOnClick}
          className="block w-[12rem] xl:mr-8"
        >
          <img src={brainwave} width={190} height={190} alt="Brainwave" />
        </a>

        <nav
          className={` fixed top-[5rem] left-0 right-0 bottom-0 bg-n-8 lg:static lg:flex lg:mx-auto lg:bg-transparent ${
            sidebar ? "flex transition-all" : "hidden"
          }`}
        >
          <div className="relative flex flex-col text-2xl items-center justify-center m-auto lg:flex-row">
            {navigation.map((nav) => (
              <a
                onClick={handleOnClick}
                href={nav.url}
                key={nav.id}
                className={`block relative font-code text-2xl uppercase text-n-1 transition-colors hover:text-color-1 ${
                  nav.onlyMobile ? "lg:hidden" : ""
                } px-6 py-8 lg:-mr-0.25 lg:text-xs lg:font-semibold ${
                  nav.url === pathname.hash ? "z-2 lg:text-n-1" : "text-n-1/50"
                } lg:leading-5 lg:hover:text-n-1 xl:px-12`}
              >
                {nav.title}
              </a>
            ))}
          </div>
          <HamburgerMenu />
        </nav>
        <a
          href="#signup"
          className="button hidden mr-8 text-n-1/50 transition-colors lg:text-n-1 lg:block"
        >
          New Account
        </a>
        <Button className="hidden lg:flex">Sign in</Button>

        <Button className="ml-auto lg:hidden" px="px-3" onClick={toggleNavbar}>
          <MenuSvg sidebar={sidebar} />
        </Button>
      </div>
    </div>
  );
};

export default Header;
