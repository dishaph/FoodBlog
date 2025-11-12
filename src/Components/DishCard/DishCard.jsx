import * as React from "react";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import StarIcon from "@mui/icons-material/Star";
import DeleteIcon from '@mui/icons-material/Delete';
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import { useDispatch } from "react-redux";

import { deleteDish } from "../../Redux/Slices/DishSlice";
import { rateDish } from "../../Redux/Slices/DishSlice";
import { useFavorites } from "../../Hooks/useFavorites";
import CustomDialog from "../CustomDialog/CustomDialog";
import "./DishCard.scss";

function DishCard({ dish }) {
    const dispatch = useDispatch();
    const { isFavorited, handleToggleFavorite, user } = useFavorites(dish.id);
    const userRating = dish.ratings?.find(r => r.userId === user?.id)?.value || 0;
    const avgRating = dish.averageRating?.toFixed(1) || "0.0";
    const [rating, setRating] = React.useState(userRating);
    const handleRatingSubmit = () => {
        if (!user) {
            alert("Please login to rate!");
            return;
        }
        dispatch(rateDish({ userId: user.id, dishId: dish.id, rating }));
        setRatingDialog(false);
    };
    const [ratingDialog, setRatingDialog] = React.useState(false);
    const [deleteDialog, setDeleteDialog] = React.useState(false);
    const [recipeDialog, setRecipeDialog] = React.useState(false);
    const [noRightsDialog, setNoRightsDialog] = React.useState(false);

    return (
        <>
            <Card className="card-container" sx={{ maxWidth: 345 }}>
                <CardHeader
                    avatar={
                        <Avatar sx={{ bgcolor: "#b83a00" }}>
                            {dish.adderUser?.charAt(0).toUpperCase()}
                        </Avatar>
                    }
                    action={
                        <IconButton
                            onClick={() => {
                                console.log(dish.addedBy)
                                if (user?.id === dish.addedBy || user?.role === "admin") {
                                    setDeleteDialog(true);
                                } else {
                                    setNoRightsDialog(true);
                                }
                            }}
                        >
                            <DeleteIcon />
                        </IconButton>
                    }
                    title={dish.title}
                    subheader={dish.dateAdded}
                />
                <CardMedia component="img" height="194" image={dish.image} alt={dish.title}/>
                <CardContent>
                    <Typography variant="body2" >
                        {dish.summary}
                    </Typography>
                    {dish.categories?.length > 0 && (
                        <Typography variant="caption" sx={{ mt: 1, display: "block" }}>
                            Categories: {dish.categories.join(", ")}
                        </Typography>
                    )}
                </CardContent>

                <CardActions disableSpacing>
                    <IconButton onClick={handleToggleFavorite}>
                        {isFavorited ? <FavoriteIcon sx={{ color: "red" }} /> : <FavoriteBorder />}
                    </IconButton>

                    <IconButton onClick={() => setRatingDialog(true)}>
                        <StarIcon sx={{ color: "#FFD700" }} />
                    </IconButton>
                    <Typography sx={{ ml: 0.5, fontSize: 13 }}>
                        {(userRating > 0 ? avgRating : dish.averageRating || "")}/5
                    </Typography>

                    <Button sx={{ marginLeft: "auto" }} onClick={() => setRecipeDialog(true)}> View Recipe </Button>
                </CardActions>
            </Card>

            <CustomDialog open={ratingDialog} title="Rate this Dish" onClose={() => setRatingDialog(false)} onConfirm={handleRatingSubmit} confirmText="Submit Rating" >
                <Rating value={rating} onChange={(e, newValue) => setRating(newValue)} size="large" />
            </CustomDialog>

            <CustomDialog open={deleteDialog} title="Delete Dish" onClose={() => setDeleteDialog(false)}
                onConfirm={() => {
                    dispatch(deleteDish(dish.id));
                    setDeleteDialog(false);
                }}
                confirmText="Delete" >
                Are you sure you want to delete <strong>{dish.title}</strong>?
            </CustomDialog>

            <CustomDialog open={recipeDialog} title={dish.title} onClose={() => setRecipeDialog(false)} hideActions >
                <Typography sx={{ whiteSpace: "pre-line" }}>
                    {dish.recipe}
                </Typography>
            </CustomDialog>

            <CustomDialog open={noRightsDialog} title="Access Denied" onClose={() => setNoRightsDialog(false)} hideActions >
                <Typography color="error" sx={{ textAlign: "center", fontWeight: 600 }}>
                    You do not have rights to delete this post!
                </Typography>
            </CustomDialog>
        </>
    );
}
export default React.memo(DishCard);