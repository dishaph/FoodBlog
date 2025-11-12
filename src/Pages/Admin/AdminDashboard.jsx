import { useSelector } from "react-redux";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import GroupIcon from "@mui/icons-material/Group";
import StarRateIcon from "@mui/icons-material/StarRate";
import FavoriteIcon from "@mui/icons-material/Favorite";

import ChartBox from "../../Components/AdminComponents/ChartBox/ChartBox";
import PieChartBox from "../../Components/AdminComponents/PieChart/PieChartBox";
import TopBox from "../../Components/AdminComponents/TopBox/TopBox";
import BarChartBoxUsers from "../../Components/AdminComponents/BarChartBox/BarCharBoxUsers";
import BarChartBoxDishes from "../../Components/AdminComponents/BarChartBox/BarChartBoxDishes";
import BigChartBox from "../../Components/AdminComponents/BigChartBox/BigChartBox";
import "./AdminDashboard.scss";


const sampleChartData = [{ name: "Jan", value: 30 }, { name: "Feb", value: 50 }, { name: "Mar", value: 45 }, { name: "Apr", value: 60 }];

const AdminDashboard = () => {
    const dishes = useSelector((state) => state.dishes.list);
    const users = useSelector((state) => state.users.list);
    const favorites = useSelector((state) => state.favorites.items);
    const totalDishes = dishes.length;
    const totalUsers = users.length;
    const totalRatings = dishes.reduce((acc, dish) => {
        if (dish.ratings && Array.isArray(dish.ratings)) {
            return acc + dish.ratings.length;
        }
        return acc;
    }, 0);
    const totalFavorites = Object.values(favorites).reduce((acc, favArray) => {
        return acc + (Array.isArray(favArray) ? favArray.length : 0);
    }, 0);

    return (
        <div className="home">
            <div className="box box1"><TopBox /></div>
            <div className="box box2"><ChartBox color="limegreen" icon={<RestaurantMenuIcon style={{ fontSize: 30 }} />} title="Total Dishes" number={totalDishes} chartData={sampleChartData} dataKey="value" linkTo="/" /></div>
            <div className="box box3"><ChartBox color="deepskyblue" icon={<GroupIcon style={{ fontSize: 30 }} />} title="Registered Users" number={totalUsers} chartData={sampleChartData} dataKey="value" linkTo="/users" /></div>
            <div className="box box4"><PieChartBox /></div>
            <div className="box box5"><ChartBox color="orange" icon={<StarRateIcon style={{ fontSize: 30 }} />} title="Total Ratings" number={totalRatings} chartData={sampleChartData} dataKey="value" linkTo="/ratings" /></div>
            <div className="box box6"><ChartBox color="purple" icon={<FavoriteIcon style={{ fontSize: 30 }} />} title="Favorite Dishes" number={totalFavorites} chartData={sampleChartData} dataKey="value" linkTo="/favourites" /></div>
            <div className="box box7"><BigChartBox /></div>
            <div className="box box8"><BarChartBoxUsers /></div>
            <div className="box box9"><BarChartBoxDishes /></div>
        </div>
    );
};
export default AdminDashboard;