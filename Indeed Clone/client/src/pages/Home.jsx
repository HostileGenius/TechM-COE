

import Header from "../components/Header";
import { Box, Typography, Button,styled } from '@mui/material';
import { useNavigate } from "react-router-dom";
import { routePath } from "../routes/route";
const Component = styled(Box)({

display : 'flex',
height : '100vh',
alignItems : 'center',
margin : '0 150px',
'& > div' : {
    width : '50%',
    display : 'flex',
    justifyContent : 'center',
    flexDirection : 'column',
    '& > p' : {
        fontSize: 56,
        lineHeight: 1.25,
        letterSpacing : -1
    },
    '& > button' : {
        width : 220,
        height : 60,
        background : 'rgb(37, 87, 167)',
        textTransform : 'none',
        fontSize : 16,
        fontWeight : 700,
        margin : 48

    }
}

})


const Home = () => {
    const navigate = useNavigate();

    const animatedImage = "https://th.bing.com/th/id/OIP.FITLkBjgb55kxKlk_hYurQHaEg?w=299&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3";
    return (
        <div>
        <Header />
        <Component> 
            <Box>
                <Typography>Let's make your next<br/> great hire. Fast.</Typography> 
                <Button variant = "contained" onClick={() => navigate(routePath.create)}> Post a Job</Button>
            </Box>
            <Box>
                 <img src = {animatedImage} alt="home" style ={{width : 600}}/>
            </Box>
        </Component>
        <p>Hello from Home</p>
        </div>
    )
}

export default Home;