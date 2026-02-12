import { filters } from "../helpers/const";

const Menu = () => {
  return (
    <>
      <div className="menu dark:bg-black dark:text-white flex sticky z-99 bottom-0 py-5 px-5 rounded-2xl gap-[50px] overflow-auto no-scrollbar bg-white overflow-hidden overflow-x-scroll">
        {filters.map((c) => (
          <>
            <a
              className="white-nowrap text-[15px] md:text-[20px]"
              href={c.path}
            >
              {c.name}
            </a>
          </>
        ))}
      </div>
    </>
  );
};

export default Menu;
