"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, LayoutGrid, Link, Mail } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { QRCodeSVG } from "qrcode.react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { saveAs } from "file-saver";
import { toPng } from "html-to-image";

const QrCodeGenerator = () => {
  const [url, setUrl] = useState("");
  const [color, setColor] = useState("#ffffff");
  const [bgColor, setBgColor] = useState("#057fff");
  const [logo, setLogo] = useState<string | null>(null);
  const [logoFile, SetLogoFile] = useState<File | null>(null);
  const [qrType, setQrType] = useState("link");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleDownload = (type: "png" | "svg") => {
    const qrCodeElem = document.getElementById("qr-code");

    if (qrCodeElem) {
      if (type === "png") {
        toPng(qrCodeElem)
          .then((dataUrl) => {
            saveAs(dataUrl, "qr-code.png");
          })
          .catch((err) => {
            console.log("Error generating QR code", err);
          });
      } else if (type === "svg") {
        const svgElem = qrCodeElem.querySelector("svg");

        if (svgElem) {
          const saveData = new Blob([svgElem.outerHTML], {
            type: "image/svg+xml;charset=utf-8",
          });
          saveAs(saveData, "qr-code.svg");
        }
      }
    }
  };

  const handleEmailInput = () => {
    const mailToLink = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(
      message
    )}`;
    setUrl(mailToLink);
  };

  return (
    <div className="z-10 relative mx-6 flex max-w-[1250px] w-full min-h-[700px] h-full">
      <Card className="flex-1 flex flex-col w-full h-auto mx-auto bg-[#ecf7ff]/80 backdrop-blur-md shadow-sm border-2 border-white/40 rounded-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center text-[#037fff]">
            QR Code Generator
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="h-full flex flex-col md:flex-row gap-8">
            <div className="flex-1 space-y-6">
              <Tabs
                defaultValue="link"
                className="space-y-6"
                onValueChange={(val) => setQrType(val)}
              >
                <TabsList className="h-10 w-full grid grid-cols-2 bg-[#057fff] text-lg">
                  <TabsTrigger value="link" className="text-white font-bold">
                    <Link className="w-4 mr-2" />
                    Link
                  </TabsTrigger>
                  <TabsTrigger value="email" className="text-white font-bold">
                    <Mail className="w-4 mr-2" />
                    Email
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="link" className="">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label
                        htmlFor="url"
                        className="font-semibold text-[#057fff]"
                      >
                        URL
                      </Label>
                      <Input
                        id="url"
                        type="text"
                        value={url}
                        placeholder="https://example.com"
                        onChange={(e) => setUrl(e.target.value)}
                        className="w-full border-2 border-white/70 focus:border-[#057fff]/70 bg-transparent rounded-md outline-none focus-visible:ring-0 placeholder:text-gray-400"
                      />
                    </div>
                  </div>
                </TabsContent>

                {/* // EMAIL TAB   */}
                <TabsContent value="email">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="font-semibold text-[#057fff]"
                      >
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        placeholder="Enter email"
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border-2 border-white/70 focus:border-[#057fff]/70 bg-transparent rounded-md outline-none focus-visible:ring-0 placeholder:text-gray-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="Subject"
                        className="font-semibold text-[#057fff]"
                      >
                        Subject
                      </Label>
                      <Input
                        id="subject"
                        type="text"
                        value={subject}
                        placeholder="Enter Subject"
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full border-2 border-white/70 focus:border-[#057fff]/70 bg-transparent rounded-md outline-none focus-visible:ring-0 placeholder:text-gray-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="message"
                        className="font-semibold text-[#057fff]"
                      >
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        value={message}
                        placeholder="Enter message"
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full border-2 border-white/70 focus:border-[#057fff]/70 bg-transparent rounded-md outline-none focus-visible:ring-0 placeholder:text-gray-400 h-24 resize-none"
                      />
                    </div>
                    <Button
                      className="py-7 px-8 bg-[#057fff] font-bold rounded-full uppercase"
                      onClick={handleEmailInput}
                    >
                      Generate email QR Code
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
              <div className="space-y-4">
                <div className="flex space-x-4">
                  <div className="flex-1 space-y-2">
                    <Label
                      htmlFor="color"
                      className="font-semibold text-[#057fff]"
                    >
                      QR Code Color
                    </Label>
                    <div className="flex items-center gap-1">
                      <div
                        className="relative w-12 flex-1 h-12 rounded-md border-2 border-white/70"
                        style={{ backgroundColor: color }}
                      >
                        <Input
                          type="color"
                          value={color}
                          onChange={(e) => setColor(e.target.value)}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </div>
                      <Input
                        type="text"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        className="flex-1 h-12 border-2 bg-transparent border-white/70 focus:border-[#057fff]/70 rounded-md outline-0 focus-visible:ring-0"
                      />
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <Label
                      htmlFor="color"
                      className="font-semibold text-[#057fff]"
                    >
                      Background Color
                    </Label>
                    <div className="flex items-center gap-1">
                      <div
                        className="relative w-12 flex-1 h-12 rounded-md border-2 border-white/70"
                        style={{ backgroundColor: bgColor }}
                      >
                        <Input
                          type="color"
                          value={bgColor}
                          onChange={(e) => setBgColor(e.target.value)}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </div>
                      <Input
                        type="text"
                        value={bgColor}
                        onChange={(e) => setBgColor(e.target.value)}
                        className="flex-1 h-12 border-2 bg-transparent border-white/70 focus:border-[#057fff]/70 rounded-md outline-0 focus-visible:ring-0"
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="logo"
                    className="font-semibold text-[#037fff]"
                  >
                    Logo
                  </Label>
                  <Input
                    disabled
                    type="file"
                    id="logo"
                    accept="image/*"
                    onChange={(e: any) => {
                      if (e.target.files && e.target.files[0]) {
                        SetLogoFile(e.target.files[0]);

                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setLogo(reader.result as string);
                        };
                        reader.readAsDataURL(e.target.files[0]);
                      }
                    }}
                    className="w-full border-2 border-white/70 focus:border-[#057fff]/70 bg-transparent rounded-md outline-none focus-visible:ring-0 placeholder:text-gray-400"
                  />
                </div>
              </div>
            </div>
            <div className="relative flex-1 bg-[#037fff] rounded-lg flex flex-col justify-center space-y-6">
              <span>
                <LayoutGrid className="w-8 h-8 text-white absolute top-4 right-4" />
              </span>
              <div id="qr-code" className="flex justify-center p-8">
                <div className="relative">
                  <QRCodeSVG
                    value={url}
                    size={256}
                    fgColor={color}
                    bgColor={bgColor}
                    imageSettings={
                      logo
                        ? { src: logo, height: 50, width: 50, excavate: true }
                        : undefined
                    }
                  />
                  {logo && (
                    <img
                      src={logo}
                      alt="logo"
                      className="absolute z-50 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-md border-none"
                    />
                  )}
                </div>
              </div>
              <div className="flex justify-center space-x-4">
                <Button variant="outline" onClick={() => handleDownload("png")}>
                  <Download className="w-4 h-4 mr-2" />
                  Download PNG
                </Button>
                <Button variant="outline" onClick={() => handleDownload("svg")}>
                  <Download className="w-4 h-4 mr-2" />
                  Download SVG
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default QrCodeGenerator;
