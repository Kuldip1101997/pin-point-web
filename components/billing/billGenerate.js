/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useRef, useEffect, useContext } from "react";
import InvoicesList from "./invoiceListTable";
import { IoSearch, IoCalendar } from "react-icons/io5";
import { Api } from "../../services/service";
import { checkForEmptyKeys } from "../../services/InputsNullChecker";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { useExcelDownloder } from "react-xls";
import { MultiSelect } from "react-multi-select-component";
import moment from "moment";
// import { Context, userContext } from "../../../pages/_app";
// import ClientList from "./clientList";

function getWeekNumbersForYear(year) {
  const weekNumbers = [];
  const date = new Date(year, 0, 4);
  weekNumbers.push("Select");
  while (date.getFullYear() === year) {
    const weekNumber = getISOWeekNumber(date);
    weekNumbers.push(weekNumber + 1);
    date.setDate(date.getDate() + 7); // Move to the next week
  }
  console.log(weekNumbers);

  return weekNumbers;
}
function getISOWeekNumber(date) {
  const dt = new Date(date);
  dt.setHours(0, 0, 0);
  dt.setDate(dt.getDate() + 4 - (dt.getDay() || 7));
  const startOfYear = new Date(dt.getFullYear(), 0, 1);
  const diff = (dt - startOfYear) / 86400000; // 86,400,000 milliseconds in a day
  return Math.ceil((diff + 1) / 7);
}

const Bill = (props) => {
  const { ExcelDownloder, Type, setData } = useExcelDownloder();
  const [clentData, setClentdata] = useState([]);
  const [excelData, setExcelData] = useState([]);
  const [guardRange, setGuardRange] = useState({
    endDate: moment(
      new Date(new Date().getTime() - 1 * 60 * 60 * 24 * 1000)
    ).format("YYYY-MM-DD"),
    startDate: moment(
      new Date(new Date().getTime() - 7 * 60 * 60 * 24 * 1000)
    ).format("YYYY-MM-DD"),
  });

  const [gRange, setGRange] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [billInfo, setBillInfo] = useState({
    invoice_date: moment(new Date()).format("YYYY-MM-DD"),
    client_name: "",
    client_address: "",
    client_phone: "",
    client_email: "",
  });
  const [items, setItems] = useState([
    {
      item_name: "",
      item_qty: 0,
      item_amount: 0,
      item_total: 0,
      item_discount: 0,
    },
  ]);
  const [fullBillDetail, setFullBillDetail] = useState({});
  const [grandTotal, setGrandTotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [subTotal, setSubTotal] = useState(0);
  const [weekStartDate, setWeekStartDate] = useState(billInfo?.start);
  const [weekEndDate, setWeekEndDate] = useState(billInfo?.end);
  const [week, setWeek] = useState();
  const [month, setMonth] = useState(moment(billInfo?.start).format("YYYY-MM"));
  const [monthStart, setMonthStart] = useState(new Date());
  const [monthEnd, setMonthEnd] = useState(new Date());

  console.log(month);

  useEffect(() => {
    if (props.isUpdate !== '') {
      getInvoice(props.isUpdate)
    }
  }, [props]);

  useEffect(() => {
    const total = items.reduce((start, item) => Number(start) + Number(item.item_total), 0);
    const discount = items.reduce((start, item) => Number(start) + Number(item.item_discount), 0);
    setSubTotal(Number(Number(total) + Number(discount)))
    setGrandTotal(Number(total));
    setDiscount(Number(discount))
  }, [items]);

  const gotoTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }




  const billGenerate = () => {

    let { anyEmptyInputs } = checkForEmptyKeys({ ...billInfo });
    if (anyEmptyInputs.length) {
      props.toaster({
        type: "error",
        message: "Fill proper client detail for invoice",
      });
      return;
    }

    let allItems = [];
    items.forEach((item, i) => {
      let { anyEmptyInputs } = checkForEmptyKeys(item);
      if (anyEmptyInputs.length === 0) {
        allItems.push(item);
      }

      if (i + 1 === items.length) {
        if (allItems.length === 0) {
          props.toaster({ type: "error", message: "Please add some item" });
          return;
        }
        const random = Math.floor(Math.random() * 999) + 100;
        const date = moment(new Date()).format("DDMMYY");



        const data = {
          ...billInfo,
          invoice_date: moment(billInfo.invoice_date, "YYYY-MM-DD").format(),
          items: allItems,
          amount: grandTotal,
          invoice_id: `${date}${random}`,
          discount: discount,
          sub_amount: subTotal,
        };

        Api("post", `pinpoint/create-bill`, data, props.router).then((res) => {
          props.loader(false);
          console.log(res);
          setBillInfo({
            invoice_date: moment(new Date()).format("YYYY-MM-DD"),
            client_name: "",
            client_address: "",
            client_phone: "",
            client_email: "",
          });
          setItems([
            {
              item_name: "",
              item_qty: 0,
              item_amount: 0,
              item_total: 0,
              item_discount: 0,
            },
          ]);
          setGrandTotal(0);
          props.setType("man");
          props.setBillId(res.data.data._id);
          setTimeout(() => {
            gotoTop()
          }, 1000);

          // if (res.status) {
          //  console.
          // } else {
          props.toaster({ type: "success", message: res.data.message });
          // }
        });
      }
    });
  };

  const updateBill = () => {

    let { anyEmptyInputs } = checkForEmptyKeys({ ...billInfo });
    if (anyEmptyInputs.length) {
      props.toaster({
        type: "error",
        message: "Fill proper client detail for invoice",
      });
      return;
    }

    let allItems = [];
    items.forEach((item, i) => {
      let { anyEmptyInputs } = checkForEmptyKeys(item);
      if (anyEmptyInputs.length === 0) {
        allItems.push(item);
      }

      if (i + 1 === items.length) {
        if (allItems.length === 0) {
          props.toaster({ type: "error", message: "Please add some item" });
          return;
        }




        const data = {
          ...billInfo,
          invoice_date: moment(billInfo.invoice_date, "YYYY-MM-DD").format(),
          items: allItems,
          amount: grandTotal,
          invoice_id: fullBillDetail.invoice_id,
          discount: discount,
          sub_amount: subTotal,
          id: fullBillDetail._id,
          client_id: fullBillDetail.client._id
        };

        Api("post", `pinpoint/update-pdf`, data, props.router).then((res) => {
          props.loader(false);
          console.log(res);
          setBillInfo({
            invoice_date: moment(new Date()).format("YYYY-MM-DD"),
            client_name: "",
            client_address: "",
            client_phone: "",
            client_email: "",
          });
          setItems([
            {
              item_name: "",
              item_qty: 0,
              item_amount: 0,
              item_total: 0,
              item_discount: 0,
            },
          ]);
          props.setIsUpdate('')
          setGrandTotal(0);
          props.setType("man");
          props.setBillId(res.data.data._id);
          setTimeout(() => {
            gotoTop()
          }, 1000);

          // if (res.status) {
          //  console.
          // } else {
          props.toaster({ type: "success", message: res.data.message });
          // }
        });
      }
    });
  };

  const getInvoice = (id) => {

    props.loader(true);
    Api("get", `pinpoint/get-bill/${id}`, "", props.router).then(
      async (res) => {
        // console.log("second",res)
        props.loader(false);
        if (res?.status) {
          // setBill(res.data.data);
          setFullBillDetail(res.data.data)
          setBillInfo({
            invoice_date: moment(new Date(res.data.data.invoice_date)).format("YYYY-MM-DD"),
            client_name: res.data.data.client.client_name,
            client_address: res.data.data.client.client_address,
            client_phone: res.data.data.client.client_phone,
            client_email: res.data.data.client.client_email,
          })

          setItems(
            res.data.data.items
          )

        } else {
          props.toaster({ type: "success", message: res?.message });
        }
      },
      (err) => {
        props.loader(false);
        props.toaster({ type: "error", message: err.message });
        console.log(err);
      }
    );
  };








  return (
    <div>
      <div>
        <div className="border-2 border-custom-lightGrayA rounded-lg p-5">
          {/* <p className="text-black font-bold">Client/Customer Details</p> */}
          <p className="text-black text-2xl font-bold mt-1">Client/Customer Details</p>
          <div className="grid md:grid-cols-2 grid-cols-1 items-start mt-5 ">
            {/* gap-5 */}
            <div className="grid grid-cols-1 md:mr-2">
              <p className="text-black text-md font-semibold mt-1">Name</p>
              <input
                placeholder="Client Name"
                value={billInfo.client_name}
                onChange={(text) => {
                  setBillInfo({ ...billInfo, client_name: text.target.value });
                }}
                type="text"
                className="rounded-md border-2 border-custom-lightGrayA mt-1 outline-none text-black bg-white p-1.5 "
              />
              {submitted && billInfo.start === "" && (
                <p className="text-red-700 mt-1">End date is required</p>
              )}
            </div>
            <div className="grid grid-cols-1 md:ml-2">
              <p className="text-black text-md font-semibold mt-1">Phone</p>
              <input
                placeholder="Client Mobile Number"
                value={billInfo.client_phone}
                onChange={(text) => {
                  setBillInfo({ ...billInfo, client_phone: text.target.value });
                }}
                type="number"
                className="rounded-md border-2 border-custom-lightGrayA mt-1 outline-none text-black bg-white  p-1.5 "
              />
              {submitted && billInfo.end === "" && (
                <p className="text-red-700 mt-1">End date is required</p>
              )}
            </div>
            <div className="grid grid-cols-1 md:mr-2">
              <p className="text-black text-md font-semibold mt-1">Email</p>
              <input
                placeholder="Client Email"
                value={billInfo.client_email}
                onChange={(text) => {
                  setBillInfo({ ...billInfo, client_email: text.target.value });
                }}
                type="text"
                className="rounded-md border-2 border-custom-lightGrayA mt-1 outline-none text-black bg-white  p-1.5 "
              />
              {submitted && billInfo.end === "" && (
                <p className="text-red-700 mt-1">End date is required</p>
              )}
            </div>
            <div className="grid grid-cols-1 md:ml-2">
              <p className="text-black text-md font-semibold mt-1">Address</p>
              <input
                placeholder="Client Address"
                value={billInfo.client_address}
                onChange={(text) => {
                  setBillInfo({
                    ...billInfo,
                    client_address: text.target.value,
                  });
                }}
                type="text"
                className="rounded-md border-2 border-custom-lightGrayA mt-1 outline-none text-black bg-white p-1.5 "
              />
              {submitted && billInfo.end === "" && (
                <p className="text-red-700 mt-1">End date is required</p>
              )}
            </div>
            <div className="grid grid-cols-1 mr-2">
              <p className="text-black text-md font-semibold mt-1">
                Receipt Date
              </p>
              <input
                value={billInfo.invoice_date}
                onChange={(text) => {
                  setBillInfo({ ...billInfo, invoice_date: text.target.value });
                }}
                type="date"
                className="rounded-md border-2 border-custom-lightGrayA mt-1 outline-none text-black bg-white  p-1.5 "
              />
              {submitted && billInfo.end === "" && (
                <p className="text-red-700 mt-1">End date is required</p>
              )}
            </div>
          </div>
          <p className="text-black text-2xl font-semibold md:mt-10 mt-5">Items</p>
          <div className="grid md:grid-cols-6 grid-cols-3 items-start mt-5 gap-5">
            <div className="col-span-2">
              <p className="text-black text-md font-semibold mt-1">Discriptions</p>
            </div>
            <div>
              <p className="text-black text-md font-semibold mt-1">Qty</p>
            </div>
            <div>
              <p className="text-black text-md font-semibold mt-1">Amount(£)</p>
            </div>
            <div>
              <p className="text-black text-md font-semibold mt-1">Discount(£)</p>
            </div>
            <div>
              <p className="text-black text-md font-semibold mt-1">Total(£)</p>
            </div>
          </div>
          {items.map((item, i) => (
            <div
              key={i}
              className="grid md:grid-cols-6 grid-cols-3 items-start mt-1 md:gap-5 gap:2"
            >
              <div className="col-span-2">
                <div className="flex w-full items-center">
                  <p className="text-black text-md font-semibold mr-2">
                    {i + 1}
                  </p>
                  <input
                    value={item.item_name}
                    placeholder="Item Discriptions"
                    onChange={(text) => {
                      item.item_name = text.target.value;
                      setItems([...items]);
                    }}
                    type="text"
                    className="rounded-md w-full border-2 border-custom-lightGrayA mt-1 outline-none text-black bg-white p-1.5 "
                  />
                  {/* {submitted && billInfo.start === "" && (
                    <p className="text-red-700 mt-1">End date is required</p>
                  )} */}
                </div>
              </div>
              <div>
                <div className="grid grid-cols-1  ">
                  <input
                    value={item.item_qty}
                    onChange={(text) => {
                      item.item_qty = text.target.value;
                      item.item_total = (item.item_qty * item.item_amount) - item.item_discount;
                      setItems([...items]);
                    }}
                    type="number"
                    className="rounded-md border-2 border-custom-lightGrayA mt-1 outline-none text-black bg-white p-1.5 "
                  />
                  {/* {submitted && billInfo.start === "" && (
                    <p className="text-red-700 mt-1">End date is required</p>
                  )} */}
                </div>
              </div>
              <div>
                <div className="grid grid-cols-1  ">
                  <input
                    value={item.item_amount}
                    onChange={(text) => {
                      item.item_amount = text.target.value;
                      item.item_total = (item.item_qty * item.item_amount) - item.item_discount;
                      setItems([...items]);
                    }}
                    type="number"
                    className="rounded-md border-2 border-custom-lightGrayA mt-1 outline-none text-black bg-white p-1.5 "
                  />
                  {/* {submitted && billInfo.start === "" && (
                    <p className="text-red-700 mt-1">End date is required</p>
                  )} */}
                </div>
              </div>
              <div>
                <div className="grid grid-cols-1  ">
                  <input
                    value={item.item_discount}
                    onChange={(text) => {
                      item.item_discount = text.target.value;
                      item.item_total = (item.item_qty * item.item_amount) - item.item_discount;
                      setItems([...items]);
                    }}
                    type="number"
                    className="rounded-md border-2 border-custom-lightGrayA mt-1 outline-none text-black bg-white p-1.5 "
                  />
                  {/* {submitted && billInfo.start === "" && (
                    <p className="text-red-700 mt-1">End date is required</p>
                  )} */}
                </div>
              </div>
              <div>
                <div className="grid grid-cols-1  ">
                  <input
                    readOnly
                    value={item.item_total}
                    onChange={(text) => {
                      item.item_total = text.target.value;
                      setItems([...items]);
                    }}
                    type="number"
                    className="rounded-md border-2 border-custom-lightGrayA mt-1 outline-none text-black bg-white p-1.5 "
                  />
                  {/* {submitted && billInfo.start === "" && (
                    <p className="text-red-700 mt-1">End date is required</p>
                  )} */}
                </div>
              </div>
            </div>
          ))}
          <div className="grid md:grid-cols-6 grid-cols-1 items-start mt-1 gap-5">
            <div className="flex items-center justify-start py-3  bg-white rounded-b ">
              <button
                className="text-white bg-black font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                type="button"
                onClick={() => {
                  setItems([
                    ...items,
                    {
                      item_name: "",
                      item_qty: 0,
                      item_amount: 0,
                      item_total: 0,
                      item_discount: 0,
                    },
                  ]);
                }}
              >
                Add Item
              </button>
            </div>

            <div className="col-span-5" >
              <p className="text-black text-right">Sub - Total amount : £{subTotal}</p>
              <p className="text-black text-right">Discount : -£{discount}</p>
              <p className="text-black text-right">Grand Total : £{grandTotal}</p>
            </div>
          </div>

          <div className="flex items-center justify-end py-3  bg-white rounded-b ">
            <button
              className="text-white bg-black font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
              onClick={props.isUpdate === '' ? billGenerate : updateBill}
            >
              {props.isUpdate === '' ? 'Generate' : 'Update'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bill;
