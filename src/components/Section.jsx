import SectionSvg from "../assets/svg/SectionSvg";

const sidebar = ({
  className,
  id,
  crosses,
  crossesOffset,
  customPaddings,
  children,
}) => {
  return (
    <div
      id={id}
      className={`relative 
        ${
        customPaddings || `py-10 lg:py-16 xl-py-20 ${crosses ? 'lg-py-32 xl:py-40' : ''}`
        } ${className || ''}`}
      >
      {children}
      <div className="hidden absolute top-0 left-0 w-0.25 h-full bg-stroke-1 pointer-events-none mg:block lg:left-7.5 xl:left-10" />
      <div className="hidden absolute top-0 left-0 w-0.25 h-full bg-stroke-1 pointer-events-none mg:block lg:right-7.5 xl:right-10" />
      {crosses && (
        <>
          <div
            className={`hidden absolute top-0 left-7.5 right-7.5 h-0.25 bg-stroke-1 ${
              crossesOffset && crossesOffset
            } pointer-events-none lg:left-10 right-10`}
          />
          <SectionSvg crossesOffset={crossesOffset} />
        </>
      )}
    </div>
  );
};

export default sidebar;
