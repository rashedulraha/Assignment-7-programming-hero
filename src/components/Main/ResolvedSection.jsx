const ResolvedSection = ({ selectedTask }) => {
  if (selectedTask.length > 0) {
    console.log(selectedTask);
  } else {
    return;
  }

  return (
    <>
      <div className="rounded-md shadow-md p-4 bg-white mt-3">
        <ul className="text-zinc-500">
          {selectedTask.map((customer, index) => (
            <div
              key={index}
              className="text-zinc-900 text-lg flex flex-col mt-5 bg-zinc-100 p-3 rounded-md border border-gray-200 hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex flex-col md:space-y-3 justify-between items-start">
                <div>
                  <h2 className="text-zinc-900 leading-6 font-semibold">
                    {customer.title}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    {customer.description}
                  </p>
                  <p className="text-xs text-gray-500 mt-3 font-bold">
                    By {customer.name} | Added:{" "}
                    {customer.date ||
                      new Date().toLocaleString("en-US", {
                        timeZone: "Asia/Dhaka",
                      })}
                  </p>
                </div>
              </div>
              <button className="btn shadow-none border-green-500 py-2 px-4 rounded-md mt-3 bg-white text-green-500 font-normal text-base leading-6  capitalize cursor-text">
                successfully Complete
              </button>
            </div>
          ))}
        </ul>
      </div>
    </>
  );
};

export default ResolvedSection;
