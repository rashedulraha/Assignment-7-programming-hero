import { ToastContainer, toast } from "react-toastify";
const CustomerCard = ({ singleCustomer, handleIncrement }) => {
  const handleIncrementButtonClicked = (singleCustomer) => {
    handleIncrement(singleCustomer);
    toast("In-progress Add");
    <ToastContainer />;
  };

  const { title, status, description, id, priority, customer, createdAt } =
    singleCustomer;
  return (
    <>
      <div
        onClick={() => handleIncrementButtonClicked(singleCustomer)}
        className="p-3 md:p-4 bg-white text-zinc-900 rounded-md shadow-md hover:shadow-lg transition-shadow duration-300 space-y-1 sm:space-y-2 w-full h-full mt-5 cursor-pointer"
      >
        <div className="flex items-center justify-between">
          <h2
            title={title}
            className="text-lg truncate font-semibold text-gray-800"
          >
            {title}
          </h2>
          <div
            className={`flex items-center gap-1 py-1 px-3 rounded-full w-fit ${
              status == "Open"
                ? "text-green-500 bg-green-100"
                : status == "In-Progress"
                ? "text-[#FF9D23] bg-yellow-100"
                : status == "Closed"
                ? "text-red-500 bg-red-100"
                : "text-gray-700"
            }  `}
          >
            <div
              className={` h-4 w-4 rounded-full 
              ${
                status == "Open"
                  ? "bg-green-400"
                  : status == "In-Progress"
                  ? "bg-[#FF9D23] "
                  : status == "Closed"
                  ? "bg-red-400"
                  : "bg-zinc-900"
              }`}
            ></div>
            <span className={`text-sm font-bold truncate`}>{status}</span>
          </div>
        </div>

        <div>
          <p className="text-gray-600 leading-6 text-sm">{description}</p>
        </div>

        <div className="flex sm:flex-row items-center sm:items-center justify-between gap-3 pt-2 border-t border-gray-100">
          <div className="flex flex-1 flex-col md:flex-row items-start sm:items-center  sm:gap-3 w-fit">
            <p className="text-gray-500 text-left leading-6 text-sm font-medium">
              #{id}
            </p>
            <p
              className={`uppercase  leading-6 text-sm font-medium w-fit ${
                priority == "HIGH PRIORITY"
                  ? "text-red-500"
                  : priority == "LOW PRIORITY"
                  ? "text-green-500"
                  : priority == "MEDIUM PRIORITY"
                  ? "text-yellow-500"
                  : "text-gray-700"
              }`}
            >
              {priority}
            </p>
          </div>
          <div className="flex flex-1  flex-row items-center sm:items-center gap-2 sm:gap-3 w-full sm:w-auto ">
            <span
              title={customer}
              className="capitalize text-sm bg-purple-100 font-semibold px-2 py-1 rounded text-purple-700 truncate   text-center "
            >
              {customer}
            </span>
            <span className="flex items-center gap-2 text-gray-600 text-sm">
              <i className="bi bi-calendar"></i>
              {createdAt}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomerCard;
