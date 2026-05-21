import Header from "@/components/layouts/Header";
import { Button } from "@/components/ui/button";
import Footer from "@/components/layouts/Footer";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Icons } from "@/components/Icons";
function Error() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden">
      <Header />
      <main className="mx-auto my-32 flex flex-1 items-center">
        <Card className="w-[350px] md:w-[500px] lg:w-[500px]">
          <CardHeader className="flex flex-col items-center text-center">
            <div className="border-muted-foreground/70 mb-4 grid size-24 place-items-center rounded-full border border-dashed">
              <Icons.exclamation
                className="text-muted-foreground/70 size-10"
                aria-hidden="true"
              />
            </div>

            <CardTitle>Oops!</CardTitle>
            <CardDescription>An Error Occurs Accidently.</CardDescription>
          </CardHeader>
          <CardFooter className="flex-col gap-2">
            <Button variant="outline" asChild>
              <Link to="/">Go Back Home</Link>
            </Button>
          </CardFooter>
        </Card>
      </main>
      <Footer />
    </div>
  );
}

export default Error;
