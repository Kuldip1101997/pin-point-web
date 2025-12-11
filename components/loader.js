import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import {
  Circles,
  RotatingSquare,
  RotatingTriangles,
} from "react-loader-spinner";

const Loader = (props) => {
  return (
    <Backdrop
      sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
      open={props.open}
    >
      {/* <CircularProgress color="inherit" /> */}
      <Circles
        height="80"
        width="80"
        color="#167DD8"
        ariaLabel="circles-loading"
        wrapperStyle={{}}
        wrapperClass=""
        visible={true}
      />

      {/* <RotatingSquare
        height="100"
        width="100"
        color="#FE7237"
        ariaLabel="rotating-square-loading"
        strokeWidth="4"
        wrapperStyle={{}}
        wrapperClass=""
        visible={true}
      /> */}

      {/* <RotatingTriangles
        visible={true}
        height="80"
        width="80"
        ariaLabel="rotating-triangels-loading"
        wrapperStyle={{}}
        wrapperClass="rotating-triangels-wrapper"
        colors={["#FE7237", "#FE7237", "#FE7237"]}
      /> */}
    </Backdrop>
  );
};

export default Loader;
