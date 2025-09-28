import Container from "../Container";

const FooterContainer = () => {
  return (
    <>
      <div className="bg-zinc-900 pt-10 pb-6">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 text-gray-400">
            <div>
              <h2 className="text-white text-lg font-bold mb-4 truncate">
                CS — Ticket System
              </h2>
              <p className="text-sm leading-6">
                CS — Ticket System is a modern and efficient support management
                platform designed to simplify communication between customers
                and businesses. Through this system, users can submit their
                issues as tickets, while the support team can easily track,
                manage, and resolve them in an organized way.
              </p>
            </div>

            <div className=" text-left sm:text-center">
              <h2 className="text-lg font-semibold mb-4 text-white">Company</h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Our Mission
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact Sales
                  </a>
                </li>
              </ul>
            </div>

            <div className=" text-left sm:text-center">
              <h2 className="text-lg font-semibold mb-4 text-white">
                Services
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Products & Services
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Customer Stories
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Download Apps
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-left sm:text-center ">
              <h2 className="text-lg font-semibold mb-4 text-white">
                Information
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Join Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-4 text-white ">
                Social Links
              </h2>
              <ul className="space-y-2 text-sm ">
                <li className=" flex md:flex-col lg:flex-row items-center gap-2 truncate">
                  <i
                    role="button"
                    className=" btn bg-white text-zinc-900  btn-circle bi bi-twitter-x"
                  ></i>
                  <a href="/" className="hover:text-white md:hidden lg:flex">
                    @CS — Ticket System
                  </a>
                </li>
                <li className="flex md:flex-col lg:flex-row truncate items-center gap-2">
                  <i
                    role="button"
                    className=" btn bg-white text-zinc-900  btn-circle bi bi-linkedin "
                  ></i>
                  <a href="/" className="hover:text-white md:hidden lg:flex">
                    @CS — Ticket System
                  </a>
                </li>
                <li className="flex md:flex-col lg:flex-row truncate items-center gap-2">
                  <i
                    role="button"
                    className=" btn bg-white text-zinc-900  btn-circle bi bi-facebook "
                  ></i>
                  <a href="/" className="hover:text-white md:hidden lg:flex">
                    @CS — Ticket System
                  </a>
                </li>
                <li className="flex md:flex-col lg:flex-row truncate items-center gap-2">
                  <i
                    role="button"
                    className=" btn bg-white text-zinc-900  btn-circle bi bi-envelope"
                  ></i>
                  <a href="/" className="hover:text-white md:hidden lg:flex">
                    @CS — Ticket System
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
            © 2025 CS — Ticket System. All rights reserved.
          </div>
        </Container>
      </div>
    </>
  );
};

export default FooterContainer;
