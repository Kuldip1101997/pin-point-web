/* eslint-disable react/display-name */
/* eslint-disable react-hooks/exhaustive-deps */
import React, {
  createContext,
  useEffect,
  useMemo,
  useState,
  useRef,
} from "react";
import Image from "next/image";
import { Api } from "../../services/service";
import { useRouter } from "next/router";
import JobTable from "./jobTable";
import moment from "moment";
import { AiFillCloseSquare } from "react-icons/ai";
import { BiRefresh } from "react-icons/bi";
import * as htmlToImage from "html-to-image";
import { useExcelDownloder } from "react-xls";

const ViewBill = React.forwardRef((props, ref) => {
  const { billId, setBillId } = props;
  const router = useRouter();
  const [jobList, setJoblist] = useState([]);
  const [bill, setBill] = useState({});
  const [openDialog, setOpenDialog] = useState(false);
  const [note, setNote] = useState("");
  const [isCapture, setIsCapture] = useState(false);
  const { ExcelDownloder, Type, setData } = useExcelDownloder();

  const tableRef = useRef(null);

  useEffect(() => {
    if (billId !== undefined && billId !== "") {
      props.gotoTop()
      getInvoice();
    }
  }, [billId]);

  const gotoTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const submit = (bills) => {
    Api("post", `pinpoint/get-bill/:id`, "", router).then((res) => {
      props.loader(false);
      if (res.status) {
        props.toaster({ type: "success", message: "Invoice Updated" });
        setBill({
          ...res.data.invoice[0],
          client: bills.client,
          vat: (res.data.invoice[0].amount / 100) * bills.client.vat,
          total:
            (res.data.invoice[0].amount / 100) * bills.client.vat +
            res.data.invoice[0].amount,
        });
        setNote(res?.data?.invoice[0]?.note || "");
        setJoblist(res.data.invoice[0].jobDetails);
        const d = [];
        res.data.invoice[0].jobDetails?.forEach((element, i) => {
          d.push({
            No: i + 1,
            Date: moment(element?.startDate).format("DD/MM/YYYY"),
            Description: `${element?.msg} from ${moment(
              element?.startDate
            ).format("DD/MM/YYYY hh:mm A")} to ${moment(
              element?.endDate
            ).format("DD/MM/YYYY hh:mm A")}`,
            Rate: element?.rate,
            Hour: element?.hour,
            Amount: element.amount.toFixed(2),
          });
        });
        setData({ userdata: d });
      } else {
        props.toaster({ type: "error", message: res.message });
      }
    });
  };

  const sendinvoice = () => {
    props.loader(true);
    var node = document.getElementById("my-node");

    htmlToImage
      .toPng(node)
      .then(function (dataUrl) {
        setIsCapture(false);
        const data = {
          // bill?.client?.email
          email: bill?.client?.client_email,
          attachment: dataUrl,
        };
        Api("post", "pinpoint/sendPdf", data, router).then(
          (res) => {
            props.loader(false);
            if (res.status) {
              props.toaster({ type: "success", message: "Sent Successfully" });
            } else {
              props.toaster({ type: "error", message: res.message });
            }
          },
          (err) => {
            props.loader(false);
          }
        );
      })
      .catch(function (error) {
        props.loader(false);
        console.error("oops, something went wrong!", error);
      });
  };

  const getInvoice = () => {
    gotoTop()
    props.loader(true);
    Api("get", `pinpoint/get-bill/${billId}`, "", router).then(
      async (res) => {
        // console.log("second",res)
        props.loader(false);
        if (res?.status) {
          setBill(res.data.data);
          // submit(res.data.invoices[0]);
          const d = [];
          res.data.data.items?.forEach((element, i) => {
            d.push({
              No: i + 1,
              Name: element.item_name,
              Date: ` ${moment(res.data.data.invoice_date).format(
                "DD/MM/YYYY"
              )}`,
              Qty: element?.item_qty,
              Amount: Number(element?.item_amount).toFixed(2),
              Total: element.item_total.toFixed(2),
            });
          });
          setData({ userdata: d });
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

  const updateStatus = () => {
    props.loader(true);

    Api(
      "patch",
      `admin/invoice/${billId}/status`,
      { status: "paid" },
      router
    ).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          props.toaster({ type: "success", message: res?.data?.message });
          setBill({
            ...bill,
            status: "paid",
          });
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

  const createContext = () => {
    props.loader(true);

    Api("post", `admin/invoice/note/${billId}`, { note }, router).then(
      async (res) => {
        props.loader(false);
        if (res?.status) {
          props.toaster({ type: "success", message: res?.data?.message });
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
    <div className="w-full bg-black p-5 flex justify-center">
      <div
        className={`${isCapture ? " p-5" : ""} bg-white w-[800px]`}
        ref={ref}
        id="my-node"
      >
        <div
          className={`${isCapture ? "hidden" : "flex justify-end items-center d_none"
            } `}
        >
          {/* <BiRefresh
            className="bg-red-700 text-white text-3xl mr-2 rounded-sm"
            onClick={() => {
              submit();
            }}
          /> */}

          <AiFillCloseSquare
            className="text-black text-4xl mr-2 d_none"
            onClick={() => {
              props.setBillId("");
              props.getBillAllList();
            }}
          />
        </div>

        <div className="grid md:grid-cols-2 grid-cols-1 border-b-2 border-gray-700 d_flex j_between">
          <div className="grid grid-cols-1 pl-2">
            <div className="py-3 w-full ">
              <img
                className="md:w-full w-[300px]   object-contain cursor-pointer"
                src="/mainLogo-3.png"
              />
              <p className="text-neutral-500 black font-normal">
                Address: 16A Salmons Way , RM13 9UL
              </p>
              <p className="text-neutral-500 black font-normal">
                <a href="tel:+44 7460 669688">
                  Tel:+44 7460 669688</a>
              </p>
              <p className="text-neutral-500 black font-normal">
                <a href="mailto:info@pinpointchase.co.88">Email:info@pinpointchase.co.uk</a>
              </p>
              {/* <Image
                src="/mainLogo.png"
                width="240"
                height="180"
                alt="icon"
                layout="fixed"
                className="my-2"
              ></Image> */}
            </div>
          </div>
          <div className="grid grid-cols-1">
            <div className="flex flex-col justify-start items-end p-3  ">
              {/* <button
                className={`${
                  isCapture
                    ? "hidden"
                    : "bg-green-700 rounded-sm text-white p-1 w-28 d_none"
                } `}
                onClick={updateStatus}
                disabled={bill?.status === "paid"}
              >
                {bill?.status === "paid" ? "Paid" : "Mark as paid"}
              </button> */}
              <p className="text-black mt-2 black">RECEIPT NO. {bill?.invoice_id}</p>
              <p className="text-black mt-1 black">
                {moment(bill?.createdAt).format("DD, MMM YYYY")}
              </p>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 grid-cols-1  mt-5 d_flex j_between">
          <div className="grid grid-cols-1">
            <div className="flex flex-col justify-start items-start p-3  ">
              <p className="text-black text-2xl font-bold">Client</p>
              {/* <p className="text-black text-2xl font-bold mt-1">Client/Customer Details</p> */}
              <p className="text-black mt-2 font-bold text-sm">
                Name:{" "}
                <span className="text-neutral-500 black font-normal">
                  {bill?.client?.client_name}
                </span>
              </p>
              <p className="text-black mt-1 font-bold text-sm flexWraper">
                Address:{" "}
                <span className="text-neutral-500 black font-normal">
                  {bill?.client?.client_address}
                </span>
              </p>
              <p className="text-black mt-1 font-bold text-sm">
                Contact #:{" "}
                <span className="text-neutral-500 black font-normal">
                  {bill?.client?.client_phone}
                </span>
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1">
            {/* <div className="flex flex-col justify-start items-end p-3  ">
              <p className="text-black font-bold">Payment Details:</p>
             
              <p className="text-black mt-1 font-bold text-sm">
                Account No:{" "}
                <span className="text-neutral-500 black font-normal">
                  57732168
                </span>
              </p>
            
              <p className="text-black mt-1 font-bold text-sm">
                Sort code:{" "}
                <span className="text-neutral-500 black font-normal">
                  30-99-50
                </span>
              </p>
              <p className="text-black mt-1 font-bold text-sm">
                Business name:{" "}
                <span className="text-neutral-500 black font-normal">
                  PINPOINT CHASE GLOBAL LTD
                </span>
              </p>
            </div> */}
          </div>
        </div>

        <div className="w-full px-2">
          {/* <JobTable data={jobList} /> */}
          <table className="w-full bg-white border rounded-md" ref={tableRef}>
            <thead className="text-left">
              <th className="min-w-[50px] border p-1 text-black">No</th>
              <th className="min-w-[50px] border p-1 text-black">Name</th>
              <th className="min-w-[50px] border p-1 text-black">Date</th>
              <th className="min-w-[50px] border p-1 text-black">Qty</th>
              <th className="min-w-[50px] border p-1 text-black">Amount(£)</th>
              {/* <th className="min-w-[50px] border p-1 text-black">Discount(£)</th> */}
              <th className="min-w-[50px] border p-1 text-black">Total(£)</th>
            </thead>

            {bill?.items?.map((item, i) => (
              <tr key={item?._id} className="text-left">
                <th className="border text-black font-normal text-sm p-1">
                  {i + 1}
                </th>
                <th className="border text-black font-normal text-sm p-1">
                  {item.item_name}
                </th>
                <th className="border text-black font-normal text-sm p-1 flex-wrap  ">
                  {`${moment(bill?.invoice_date).format("DD/MM/YYYY")}`}
                </th>
                <th className="border text-black font-normal text-sm p-1">
                  {item?.item_qty}
                </th>
                <th className="border text-black font-normal text-sm p-1">
                  {Number(item?.item_amount).toFixed(2)}
                </th>
                {/* <th className="border text-black font-normal text-sm p-1">
                  {Number(item?.item_discount).toFixed(2)}
                </th> */}
                <th className="border text-black font-normal text-sm p-1">
                  {item?.item_total?.toFixed(2)}
                </th>
              </tr>
            ))}
          </table>
        </div>

        <div className="grid md:grid-cols-2 grid-cols-1  mt-5 d_flex j_between">
          <div className="grid grid-cols-1">
            {/* <div className="flex flex-col justify-start items-start p-3  ">
              <p className="text-black mt-2 font-bold text-sm flexWraper">
                Address:{" "}
                <span className="text-neutral-500 black font-normal">
                  {bill?.client?.billingAddress}
                </span>
              </p>
              <p className="text-black mt-1 font-bold text-sm">
                Phone #:{" "}
                <span className="text-neutral-500 black font-normal">
                  {bill?.client?.phoneNumber}
                </span>
              </p>
              <p className="text-black mt-1 font-bold text-sm">
                Email:{" "}
                <span className="text-neutral-500 black font-normal">
                  {bill?.client?.email}
                </span>
              </p>
            </div> */}
          </div>
          <div className="grid grid-cols-1">
            <div className="flex flex-col justify-start items-end p-3  ">
              <p className="text-neutral-500 black font-normal text-sm  ">
                Sub - Total amount:{" "}
                <span className="text-black mt-2 font-bold ">
                  £{bill?.sub_amount?.toFixed(2)}
                </span>
              </p>
              {/* <p className="text-neutral-500 black font-normal text-sm  ">
                VAT {bill?.client?.vat}%:{" "}
                <span className="text-black mt-2 font-bold ">
                  £{bill?.vat?.toFixed(2)}
                </span>
              </p> */}
              <p className="text-neutral-500 black font-normal text-sm  ">
                Discount:
                <span className="text-black mt-2 font-bold "> -£{bill?.discount?.toFixed(2)}</span>
              </p>
              <p className="text-neutral-500 black font-normal text-sm  ">
                Grand Total:{" "}
                <span className="text-black mt-2 font-bold ">
                  £{bill?.amount?.toFixed(2)}
                </span>
              </p>
              <div className={`${isCapture ? "hidden" : "flex mt-5 d_none"}`}>
                {/* <button
                  className="bg-red-700 rounded-sm text-white p-1 text-sm"
                  onClick={() => {
                    setOpenDialog(true);
                  }}
                >
                  View Note
                </button> */}
                <button
                  className="bg-black rounded-sm text-white ml-1 p-1 text-sm"
                  onClick={props.handlePrint}
                >
                  Print Receipt
                </button>
                <button
                  className="bg-black rounded-sm text-white ml-1 p-1 text-sm"
                  onClick={() => {
                    setIsCapture(true);
                    setTimeout(() => {

                      sendinvoice();
                    }, 1000);
                  }}
                >
                  Send Receipt
                </button>
                <ExcelDownloder
                  // data={data}
                  filename={"book"}
                  type={Type.Button} // or type={'button'}
                >
                  <button className="bg-black rounded-sm text-white ml-1 p-1 text-sm">
                    Excel
                  </button>
                </ExcelDownloder>
              </div>
            </div>
          </div>
        </div>
        <div className="border-b-2 border-gray-700 pb-5 px-2">
          {/* <p className="text-black text-xs text-normal">
            Please quote your invoice number and customer ref in all
            correspondence or when making payment. Failure to do so may result
            in us being unable to identify your account or cause a delay in
            applying your payment. For payment enquiries or to discuss the
            content of this invoice please contact: Olsi Kasa <a href="tel:+44 7460 669688">+44 7460 669688</a>
          </p>
          <p className="text-black text-bold mt-2">
            PLEASE NOTE THAT PAYMENT IS DUE WITHIN 7 DAYS OF INVOICE DATE, THANK
            YOU FOR YOUR COOPERATION
          </p> */}
          <p className="text-black text-bold mt-2">Thanks for patronising Pinpoint Chase Global Ltd</p>
        </div>
        {/* <p className="text-black text-normal text-xs py-3 px-2">
          © 2022 JK Security Limited
        </p> */}

        {openDialog ? (
          <>
            <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none d_none">
              <div className="relative my-6 w-1/2">
                <div className="border-2 rounded-md shadow-lg relative flex flex-col w-full bg-black outline-none focus:outline-none border-red-900">
                  <div className="flex items-start justify-between p-5   rounded-t">
                    <h3 className="text-2xl font-semibold text-white">Note</h3>
                  </div>
                  <div className="px-5 pt-5 pb-5 border-0  bg-black relative  md:h-auto w-full">
                    <textarea
                      className="w-full text-black p-1"
                      rows={8}
                      value={note}
                      onChange={(text) => {
                        setNote(text.target.value);
                      }}
                    ></textarea>
                  </div>

                  <div className="flex items-center justify-end p-3  bg-black rounded-b">
                    <button
                      className="text-green-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                      type="button"
                      onClick={() => {
                        createContext();
                      }}
                    >
                      Create
                    </button>
                    <button
                      className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                      type="button"
                      onClick={() => {
                        setOpenDialog(false);
                      }}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
          </>
        ) : null}
      </div>
    </div>
  );
});

export default ViewBill;
