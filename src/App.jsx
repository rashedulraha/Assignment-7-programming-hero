import { Suspense, useEffect, useState } from "react";
import FooterContainer from "./components/Footer/FooterContainer";
import CustomerCardContainer from "./components/Main/CustomerCardContainer";
import Navbar from "./components/Navbar/Navbar";
import ProgressAndResolvedCard from "./components/Main/ProgressAndResolvedCard";
import Container from "./components/Container";

const customerJsonData = async () => {
  const response = await fetch(`customerData.json`);
  return response.json();
};

// const customerResultJsonData = customerJsonData();

const App = () => {
  const [allCustomerData, setAllCustomerData] = useState([]);
  const [customerDataUsingState, setCustomerDataUsingState] = useState([]);
  const [resolvedCardSection, setResolvedCardSection] = useState([]);
  const [selectedTask, setSelectedTask] = useState([]);

  useEffect(() => {
    customerJsonData().then((customerData) => setAllCustomerData(customerData));
  }, []);

  const handleResolvedIncrement = (customerData) => {
    if (!customerData || !customerData.id) {
      console.log("Invalid customer data!");
      return;
    }

    const findObject = customerDataUsingState.find(
      (customer) => customer.id === customerData.id
    );
    if (findObject) {
      setResolvedCardSection([...resolvedCardSection, findObject]);

      const updateCustomerIssue = customerDataUsingState.filter(
        (customerItem) => customerItem.id !== customerData.id
      );
      setCustomerDataUsingState(updateCustomerIssue);

      setSelectedTask([...selectedTask, customerData]);
    } else {
      console.log("Customer not found!");
    }

    const updateMainCustomerCard = allCustomerData.filter(
      (customer) => customer.id !== customerData.id
    );
    setAllCustomerData(updateMainCustomerCard);
  };

  const handleIncrement = (singleCustomer) => {
    if (
      !customerDataUsingState.some(
        (customer) => customer.id === singleCustomer.id
      )
    ) {
      setCustomerDataUsingState([...customerDataUsingState, singleCustomer]);
    }
  };

  return (
    <div>
      <Navbar />

      <div className="bg-[#e5e7eb] pt-6 md:pt-12 w-full h-auto">
        <ProgressAndResolvedCard
          customerDataUsingState={customerDataUsingState}
          resolvedCardSection={resolvedCardSection}
        />

        <Container>
          <Suspense fallback={"Loading data...."}>
            <CustomerCardContainer
              customerDataUsingState={customerDataUsingState}
              handleIncrement={handleIncrement}
              selectedTask={selectedTask}
              // customerResultJsonData={customerResultJsonData}
              handleResolvedIncrement={handleResolvedIncrement}
              allCustomerData={allCustomerData}
            />
          </Suspense>
        </Container>
      </div>
      <FooterContainer />
    </div>
  );
};

export default App;
