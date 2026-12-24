import { Link, useLocation } from "react-router";

const BreadCrumb = () => {
  const location = useLocation();
  const paths = location.pathname.split("/").filter(Boolean);
  return (
    <>
     <div className="flex gap-3">

      <Link to="/">Home</Link>

      {paths.map((path, index) => {

        const url = "/" + paths.slice(0, index + 1).join("/");

        return (
          <div key={url} className="flex gap-3">

            <span>/</span>

            <Link to={url}>
              {path}
            </Link>

          </div>
        );

      })}

    </div>
  
    </>
  )
};

export default BreadCrumb;
