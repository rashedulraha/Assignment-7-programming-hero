import Container from "../Container";

const Navbar = () => {
  const navItems = [
    { name: "Home" },
    { name: "FAQ" },
    { name: "Changelog" },
    { name: "Download" },
    { name: "Contact" },
  ];

  return (
    <>
      <div className="bg-white  text-zinc-900">
        <Container>
          <div className="flex items-center justify-between py-3 md:py-4 ">
            <div>
              <h2 className="truncate text-lg md:text-2xl lg:text-2xl font-semibold  cursor-pointer">
                CS — Ticket System
              </h2>
            </div>
            <div className="space-x-5  flex  items-center">
              <div className="hidden lg:flex space-x-6">
                {navItems.map((item) => (
                  <a
                    className="hover:text-[#632EE3] cursor-pointer"
                    key={item.name}
                  >
                    {item.name}
                  </a>
                ))}
              </div>

              <button className=" px-3 py-[6px]  md:px-3 md:py-2 rounded-md text-white hidden sm:flex bg-gradient-to-r from-[#632EE3] to-[#9F62F2] border-none shadow-none font-semibold cursor-pointer ">
                <i className="bi bi-plus-lg font-semibold mr-1 "></i> New Ticket
              </button>

              {/* mobile menu bar  */}

              <div className="dropdown dropdown-end  lg:hidden">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle"
                >
                  <i className="bi bi-list  text-2xl text-zinc-900 font-bold"></i>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-white rounded-box z-1 mt-[14px] w-52 p-2 "
                >
                  {
                    <div className=" flex flex-col space-y-2">
                      {navItems.map((item) => (
                        <a
                          key={item.name}
                          className="hover:bg-zinc-200 px-2 py-1 rounded-md cursor-pointer text-base"
                        >
                          {item.name}
                        </a>
                      ))}
                      <button className=" md:hidden btn px-3 py-[6px]  md:px-3 md:py-2 rounded-md text-white sm:flex bg-gradient-to-r from-[#632EE3] to-[#9F62F2] border-none shadow-none font-semibold cursor-pointer ">
                        <i className="bi bi-plus-lg font-semibold mr-1 "></i>{" "}
                        New Ticket
                      </button>
                    </div>
                  }
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Navbar;
