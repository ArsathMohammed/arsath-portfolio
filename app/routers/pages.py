from fastapi import APIRouter, Request
from fastapi.templating import Jinja2Templates

router = APIRouter()
templates = Jinja2Templates(directory="app/templates")

@router.get("/")
def home_root(request: Request):
    return templates.TemplateResponse("index.html", {"request": request, "title": "Home"})

@router.get("/home")
def home_page(request: Request):
    return templates.TemplateResponse("index.html", {"request": request, "title": "Home"})

@router.get("/about")
def about_page(request: Request):
    return templates.TemplateResponse("about.html", {"request": request, "title": "About"})

@router.get("/projects")
def projects_page(request: Request):
    return templates.TemplateResponse("projects.html", {"request": request, "title": "Projects"})

@router.get("/experience")
def experience_page(request: Request):
    return templates.TemplateResponse("experience.html", {"request": request, "title": "Experience"})

@router.get("/contact")
def contact_page(request: Request):
    return templates.TemplateResponse("contact.html", {"request": request, "title": "Contact"})
