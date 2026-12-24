import { Link } from "react-router-dom"
import { Button } from "./ui/button"
import { Copy, Download, Trash } from "lucide-react"
import useFetch from "@/hooks/use-fetch"
import { deleteUrl } from "@/db/apiUrls"
import { BeatLoader } from "react-spinners"
import Error from "@/components/error"

const LinkCard = ({ url, fetchUrls }) => {
  const {loading:loadingDelete, error:deleteError, fn:fnDelete} = useFetch(deleteUrl, url?.id);

  const handleDelete = async () => {
    const deletedUrl = await fnDelete();
    if (deletedUrl) await fetchUrls();
  };

  const downloadImage = () => {
    const imageUrl = url?.qr;
    const fileName = url?.title;

    const anchor = document.createElement("a");
    anchor.href = imageUrl;
    anchor.download = fileName;

    document.body.appendChild(anchor);

      anchor.click();

    document.body.removeChild(anchor);
  }
  return (
    <div className="flex flex-col md:flex-row gap-5 border p-4 bg-gray-900 rounded-lg">
      <img
        className="h-32 object-contain ring ring-blue-500 self-start"
        src={url?.qr}
        alt="qr code" />
      <Link to={`/link/${url?.id}`} className="flex flex-col flex-1">
        <span className="text-3xl font-extrabold hover:underline cursor-pointer">
          {url?.title}
        </span>
        <span className="text-2xl text-blue-400 font-bold hover:underline cursor-pointer">
          https://substack.com/{url?.custom_url ? url?.custom_url : url.short_url}
        </span>
        <span className="flex items-center gap-1 hover:underline cursor-pointer">
          {url?.original}
        </span>
        <span className="flex items-end font-extralight text-sm flex-1">{new Date(url?.created_at).toLocaleString()}</span>
      </Link>

      <div className="flex gap-2">
        <Button variant="ghost" onClick={()=>
          navigator.clipboard.writeText(`https://substack.com/${url?.short_url}`)
        }>
          <Copy />
        </Button>
        <Button variant="ghost" onClick={downloadImage}>
          <Download />
        </Button>
        <Button variant="ghost" disabled={loadingDelete} onClick={handleDelete}>
          {loadingDelete ? <BeatLoader size={5} color="white"/> : <Trash />}
        </Button>
        {deleteError && <Error message={deleteError.message} />}
      </div>
    </div>
  )
}

export default LinkCard
