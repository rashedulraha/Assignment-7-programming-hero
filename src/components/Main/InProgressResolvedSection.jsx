import { ToastContainer, toast } from "react-toastify";
const InProgressResolvedSection = ({
  customerDataUsingState,
  handleResolvedIncrement,
}) => {
  if (!customerDataUsingState || customerDataUsingState.length == 0) {
    return (
      <div>
        <h2 className="text-zinc-400 text-center text-lg font-semibold  mt-5 bg-zinc-100 py-8 rounded-md leading-6">
          No Customers Data <br /> Available
        </h2>
      </div>
    );
  } else {
    // console.log(customerDataUsingState);
  }

  const customerComplete = (customer) => {
    handleResolvedIncrement(customer);
    toast("Complete");
    <ToastContainer />;
  };
  return (
    <>
      <div className="rounded-md shadow-md p-4 bg-white mt-3">
        <ul>
          {customerDataUsingState.map((customer, index) => (
            <div
              className="text-zinc-900  text-lg flex flex-col mt-5 bg-zinc-100  p-3 rounded-md "
              key={index}
            >
              <h2 className="text-zinc-900 leading-6 font-semibold ">
                {customer.title}
              </h2>
              <li
                onClick={() => customerComplete(customer)}
                className="btn mt-3 bg-green-500 text-white font-semibold text-lg border-0 leading-6"
              >
                Complete
              </li>
            </div>
          ))}
        </ul>
      </div>
    </>
  );
};

export default InProgressResolvedSection;
