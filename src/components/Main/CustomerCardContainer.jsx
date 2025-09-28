import CustomerCard from "./CustomerCard";
import InProgressResolvedSection from "./InProgressResolvedSection";
import ResolvedSection from "./ResolvedSection";

const CustomerCardContainer = ({
  handleIncrement,
  customerDataUsingState,
  handleResolvedIncrement,
  selectedTask,
  allCustomerData,
}) => {
  return (
    <>
      <div className="bg-[#e5e7eb] pt-4  md:pb-12 md:pt-12 h-auto">
        <div>
          <div>
            <h2 className="font-semibold text-lg md:text-2xl text-zinc-900">
              Customer Tickets
            </h2>
          </div>
          <div className="grid grid-cols-12 gap-5">
            <div className="col-span-12 md:col-span-8 lg:col-span-9 grid grid-cols-1 lg:grid-cols-2  gap-3 w-full h-full ">
              {allCustomerData.map((singleCustomer) => (
                <CustomerCard
                  handleIncrement={handleIncrement}
                  key={singleCustomer.id}
                  singleCustomer={singleCustomer}
                />
              ))}
            </div>

            <div className="col-span-12 md:col-span-4 lg:col-span-3  mb-5 sm:mb-0 ">
              <div>
                <div>
                  <h2 className="font-semibold text-lg md:text-2xl text-zinc-900 pt-5 md:text-center">
                    Task Status
                  </h2>
                  <hr className="text-gray-300 mt-2" />
                </div>

                <InProgressResolvedSection
                  customerDataUsingState={customerDataUsingState}
                  handleResolvedIncrement={handleResolvedIncrement}
                />
              </div>
              {/*  */}
              <div>
                <div>
                  <h2 className="font-semibold text-lg md:text-2xl text-zinc-900 pt-5 md:text-center">
                    Resolved Task
                  </h2>
                  <hr className="text-gray-300 mt-2" />
                </div>
              </div>

              <ResolvedSection selectedTask={selectedTask} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomerCardContainer;
