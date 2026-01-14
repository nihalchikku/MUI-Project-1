import { createTheme } from "@mui/material/styles";

 const theme= createTheme({
    palette:{
        primary:{
            main:"#1760a5",
            light:"skyblue"
        },
        secondary:{
            main:"#15c630",
        },
        otherColor:{
            main:"#999"
        },
        background:{
            default:"#f4f6f8",
            paper:"#ffffff",
        }
    }
})

export default theme;