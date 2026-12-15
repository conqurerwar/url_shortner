import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useState } from "react"
import { useNavigate } from "react-router-dom"


const LandingPage = () => {
  const [longUrl, setLongUrl] = useState();
  const navigate = useNavigate();
  const handleShortened = (e) =>{
    e.preventDefault()
    if(longUrl)navigate(`/auth?createNew=${longUrl}`);
  }

  return (
    <div className="flex flex-col items-center">
      <h2 className="my-10 sm:my-16 text-3xl sm:text-6xl lg::text-7xl text-white text-center font-extrabold">
        The only URL Shortner <br /> you&rsquo;ll ever need!👇🏻
      </h2>
      <form className="sm:h-14 flex flex-col sm:flex-row w-full md:w-2/4 gap-2" onSubmit={handleShortened}>
        <Input type={'url'}
          value={longUrl}
          placeholder="Enter your long url"
          onChange={(e)=>setLongUrl(e.target.value)}
          className='h-full flex-1 py-4 px-4'
        />
        <Button className='h-full' type='submit' variant="destructive">shorten</Button>
      </form>
      <img src="/public/banner1.jpg" alt="banner" className="w-full my-11 md:px-11" />
      <Accordion type='multiple' collapsible className={'w-full h-scree md:px-11'}>
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Do I need an account to use the app?</AccordionTrigger>
          <AccordionContent>
            Yes. Creating an account helps you to manage your urls and analytics
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>What analytics are available for my shortened URLs?</AccordionTrigger>
          <AccordionContent>
            Yes. You can view the no of clicks, geolocation data of the clicks and device types (mobile/desktop) for each of your shortened URLs.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

export default LandingPage
