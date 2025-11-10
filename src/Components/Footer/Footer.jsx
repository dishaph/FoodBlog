import React from 'react'
import './Footer.scss'


export default function Footer() {
return (
<footer className="footer">
<p>© {new Date().getFullYear()} FoodBlog. All rights reserved.</p>
</footer>
)
}