import type { ReactNode } from "react";
import type { LegalSection } from "@/components/layout/LegalPage";
import { SITE, fullAddress } from "@/lib/site";
import type { Locale } from "./config";

// Privacy, cookie and terms text in every language. English is the authoritative wording;
// each translation must say the same thing. When a policy changes, change all four.
// Written from how the site actually handles data (APP 1, 5, 8, 12 and 13 for privacy).

export interface LegalCtx {
  /** Online quotes switched on (lib/features.ts). */
  quote: boolean;
  /** Internal link in the page language. */
  L: (path: string, text: string) => ReactNode;
}

interface LegalText {
  /** "Last updated {date}". */
  updated: string;
  contact: string;
  privacy: { description: string; sections: (c: LegalCtx) => LegalSection[] };
  cookies: { description: string; sections: (c: LegalCtx) => LegalSection[] };
  terms: { description: string; sections: (c: LegalCtx) => LegalSection[] };
}

const { name, legalName, abn, mobile, phone, email } = SITE;
const addr = fullAddress;
const oaic = (
  <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer">
    oaic.gov.au
  </a>
);

const en: LegalText = {
  updated: "Last updated {date}",
  contact: `${mobile}, ${phone} or ${email}`,
  privacy: {
    description: "How YT Aluminium collects, uses, stores and protects personal information, in line with the Australian Privacy Principles.",
    sections: ({ quote, L }) => {
      const contact = en.contact;
      return [
        ["Who we are", [`This policy covers ${legalName} (ABN ${abn}), trading as ${name}, ${addr}. In this policy "we" and "us" mean YT Aluminium. We handle personal information in line with the Australian Privacy Principles in the Privacy Act 1988 (Cth).`]],
        [
          "What we collect",
          [
            ...(quote ? ["When you send a quote request on this website: your name, phone number, company (optional), delivery suburb or pick-up choice, notes, your product list, and any photo or file of your list that you attach."] : []),
            "When you call, email, WhatsApp or WeChat us: the details you give us, such as your name, phone number, address and what you want to order.",
            "When you buy from us: the details needed to supply, deliver and invoice the order.",
            "When you browse this website, Vercel Web Analytics records the page address, the time, the site you came from, your approximate location (country, region and city), and your browser, operating system and device type. It sets no cookies. To count visitors it uses a temporary code made from your browser's request, discarded after 24 hours. We do not use this to identify you.",
            "We do not ask for sensitive information such as health, racial or religious information. Please do not include it in a request. You can ask us about products and prices without giving your name.",
          ],
        ],
        [
          "How we use it",
          [
            "To see which pages are useful and improve the website; and to reply with prices, answer your questions, supply and deliver your order or arrange pick-up, and keep the business and tax records the law requires.",
            "We do not use your details for marketing, we do not send newsletters, and we do not sell or rent your details to anyone.",
            "If you do not give us a contact number or email, we may not be able to reply to your request.",
          ],
        ],
        [
          "Who we share it with",
          [
            "Only the people and services we need to do the job: our staff, the courier or driver delivering your order, and our accountant.",
            `The service providers that run our website and email: Vercel Inc. hosts this website and counts visits, ${quote ? "Resend delivers quote requests sent from the website to our inbox, " : ""}and Google (Gmail) runs our email. These providers are based in the United States and may store information outside Australia. We use them only to run the website and email.`,
            "We keep customer accounts and invoices in MYOB, and use online storage providers for business records. These providers may store information outside Australia.",
            "We may also disclose information when the law requires it.",
          ],
        ],
        [
          "Stored on your device",
          [
            <>
              {quote ? "Your quote list and a few website settings are" : "A few website settings are"} saved in your own browser, not on our systems. See our {L("/cookies", "cookie policy")}.
            </>,
          ],
        ],
        [
          "How we keep it safe",
          [
            `The website uses HTTPS encryption.${quote ? " The website itself does not keep a copy of quote requests: they are delivered to our email inbox, which only our staff can access." : ""} Paper records are kept at our premises.`,
            "We keep customer account details, including inactive accounts, so we can serve you if you return. We keep invoices and other business records for at least seven years, as the law requires. You can ask us to delete details we are no longer required to keep.",
            "If a data breach is likely to cause you serious harm, we will tell you and, where required, the Office of the Australian Information Commissioner.",
          ],
        ],
        ["Seeing or correcting your details", [`You can ask to see the personal information we hold about you, or ask us to correct or delete it, by contacting us on ${contact}. We will reply within 30 days. There is no charge.`]],
        [
          "Questions and complaints",
          [
            `Contact us on ${contact} or at ${addr}. We will reply within 30 days.`,
            <>If you are not satisfied with our reply, you can complain to the Office of the Australian Information Commissioner at {oaic} or on 1300 363 992.</>,
          ],
        ],
        ["Changes to this policy", ["We will update this page if the way we handle information changes. The date at the top shows when it last changed."]],
      ];
    },
  },
  cookies: {
    description: "YT Aluminium does not use advertising or tracking cookies. This page lists what the website saves in your browser and why.",
    sections: ({ quote, L }) => [
      [
        "In short",
        [
          "This website does not use advertising cookies or track you across other websites, and it does not set cookies of its own. That is why there is no cookie banner.",
          "It saves a few things in your own browser so the site works the way you expect. We cannot see them.",
        ],
      ],
      [
        "What is saved in your browser",
        [
          ...(quote ? ["Your quote list (yt-quote-v3): the products you add, so the list is still there when you come back. It stays until you remove the items or clear your browser data."] : []),
          "Holiday notice (yt-holiday-seen): remembers that you closed the holiday notice, so it does not pop up again on every page. It is deleted when you close the tab.",
          "Language banner choice (yt-lang-suggest-dismissed): remembers that you closed the language suggestion or picked a language, so it does not show again.",
          ...(quote ? ["Quote hand-off (yt-quote-draft): carries what you type or photograph in the box on the home page to the quote page. It is deleted as soon as the quote page reads it, and when you close the tab."] : []),
        ],
      ],
      [
        "Other services",
        [
          "The map on the contact page comes from Google Maps. It only loads when you press Show map, and Google may then set its own cookies under its own privacy policy.",
          "WhatsApp, WeChat and email links open those apps. What you send there is handled under their own policies.",
          "We count visits with Vercel Web Analytics. For each page view it records the page address, the time, the site you came from, your approximate location (country, region and city), and your browser, operating system and device type. It sets no cookies. To count visitors, it uses a temporary code made from your browser's request, which is discarded after 24 hours. We use this information only to see how the website is used, and we do not use it to identify you.",
          "Our hosting provider, Vercel, keeps standard technical logs (such as IP address and browser type) to run and protect the website. It does not use them to track you across other websites.",
        ],
      ],
      [
        "Your choices",
        [
          quote
            ? "You can clear everything this website has saved at any time in your browser settings, or remove items from your quote list on the quote page. The website still works if your browser blocks storage; your quote list just will not be remembered between visits."
            : "You can clear everything this website has saved at any time in your browser settings. The website still works if your browser blocks storage.",
          <>For how we handle the details you send us, see our {L("/privacy", "privacy policy")}.</>,
        ],
      ],
    ],
  },
  terms: {
    description: "The terms for using the YT Aluminium website, including what its product pictures, drawings, sizes and colours can be relied on for.",
    sections: ({ L }) => [
      ["About these terms", [`This website is run by ${legalName} (ABN ${abn}), trading as ${name}, ${addr}. By using it you agree to these terms. They cover the website only. They are not the terms on which we sell goods.`]],
      [
        "Product information is a guide",
        [
          "Pictures, 3D models, animations, cross section drawings, sizes and colours are there to help you identify products. They are not engineering or fabrication drawings, and colours look different from screen to screen.",
          "Before you order, cut or build, confirm sizes, profiles, finishes and compatibility with us, and ask for a sample where colour or fit matters.",
          "You or your installer are responsible for making sure a product suits the job and meets the building codes and standards that apply to it.",
        ],
      ],
      ["Prices, stock and orders", ["The website does not show prices and does not accept orders. Products, packs and availability can change without notice. A price or order is only agreed when we confirm it with you."]],
      ["Our content", ["The text, pictures, drawings, 3D models and logo on this website belong to us or are used with permission. You may view them and print them to order from us or to plan a job using our products. Do not copy or reuse them for any other purpose without our written permission."]],
      ["Links and other services", ["The website links to services run by others, such as Google Maps and WhatsApp. We are not responsible for their content or how they work."]],
      [
        "Our liability",
        [
          "We try to keep this website accurate and available, but we do not promise that it is free of errors or always online. To the extent the law allows, we are not liable for loss caused by relying on the website without confirming the details with us.",
          "Nothing in these terms excludes or limits any right or guarantee you have under the Australian Consumer Law or any other law that cannot be excluded.",
        ],
      ],
      ["Privacy", [<>Our {L("/privacy", "privacy policy")} explains how we handle personal information.</>]],
      ["Law that applies", ["These terms are governed by the law of New South Wales, Australia."]],
      ["Changes and questions", [`We may update these terms; the date at the top shows the last change. Questions: ${en.contact}.`]],
    ],
  },
};

const zh: LegalText = {
  updated: "最后更新：{date}",
  contact: `${mobile}、${phone} 或 ${email}`,
  privacy: {
    description: "YT Aluminium 如何按照澳大利亚隐私原则收集、使用、保存和保护个人信息。",
    sections: ({ quote, L }) => [
      ["我们是谁", [`本政策适用于 ${legalName}（ABN ${abn}），经营名称为 ${name}，地址：${addr}。本政策中的"我们"指 YT Aluminium。我们按照澳大利亚《1988 年隐私法》（联邦）中的澳大利亚隐私原则处理个人信息。`]],
      [
        "我们收集哪些信息",
        [
          ...(quote ? ["你在本网站提交报价请求时：姓名、电话、公司（可选）、送货区域或自提选择、备注、产品清单，以及你附上的清单照片或文件。"] : []),
          "你通过电话、电子邮件、WhatsApp 或微信联系我们时：你提供的资料，例如姓名、电话、地址和想订购的产品。",
          "你向我们购买时：供货、送货和开发票所需的资料。",
          "你浏览本网站时，Vercel Web Analytics 会记录页面地址、时间、你从哪个网站过来、你的大概位置（国家、州和城市），以及你的浏览器、操作系统和设备类型。它不设置 Cookie。为了统计访客人数，它会根据你的浏览器请求生成一个临时代码，24 小时后删除。我们不会用这些信息识别你的身份。",
          "我们不会索取健康、种族或宗教等敏感信息，请不要在请求中填写这类信息。你不留姓名也可以咨询产品和价格。",
        ],
      ],
      [
        "我们如何使用这些信息",
        [
          "用来了解哪些页面有用并改进网站；回复报价、解答问题、供货送货或安排自提；以及保存法律要求的业务和税务记录。",
          "我们不会把你的资料用于营销，不发送电子报，也不会把你的资料出售或出租给任何人。",
          "如果你没有留下电话或电子邮件，我们可能无法回复你。",
        ],
      ],
      [
        "我们会与谁共享",
        [
          "只限于完成工作所需的人员和服务：我们的员工、为你送货的快递或司机，以及我们的会计师。",
          `运营网站和电子邮件的服务商：Vercel Inc. 托管本网站并统计访问量，${quote ? "Resend 把网站上提交的报价请求发送到我们的邮箱，" : ""}Google（Gmail）提供我们的电子邮件服务。这些服务商位于美国，可能会在澳大利亚境外存储信息。我们只用它们来运营网站和电子邮件。`,
          "我们用 MYOB 管理客户账户和发票，并使用网上存储服务保存业务记录。这些服务商可能会在澳大利亚境外存储信息。",
          "在法律要求时，我们也可能披露相关信息。",
        ],
      ],
      ["保存在你设备上的内容", [<>{quote ? "你的报价清单和少量网站设置" : "少量网站设置"}保存在你自己的浏览器里，不在我们的系统中。详见我们的{L("/cookies", "Cookie 政策")}。</>]],
      [
        "我们如何保护信息",
        [
          `本网站使用 HTTPS 加密。${quote ? "网站本身不保存报价请求，请求会直接发到我们的邮箱，只有我们的员工可以查看。" : ""}纸质记录保存在我们的公司内。`,
          "我们会保留客户账户资料，包括不再活跃的账户，方便你下次再来时为你服务。发票和其他业务记录按法律要求至少保存七年。对于我们已不需要保留的资料，你可以要求删除。",
          "如果数据泄露可能对你造成严重伤害，我们会通知你，并在需要时通知澳大利亚信息专员办公室（OAIC）。",
        ],
      ],
      ["查看或更正你的资料", [`你可以通过 ${zh.contact} 联系我们，要求查看我们保存的你的个人信息，或要求更正或删除。我们会在 30 天内回复，不收取任何费用。`]],
      [
        "问题和投诉",
        [
          `请通过 ${zh.contact} 联系我们，或到 ${addr} 找我们。我们会在 30 天内回复。`,
          <>如果你对我们的答复不满意，可以向澳大利亚信息专员办公室投诉：网站 {oaic}，电话 1300 363 992。</>,
        ],
      ],
      ["本政策的更改", ["如果我们处理信息的方式有变，会更新本页。页面顶部的日期就是最近一次更新的日期。"]],
    ],
  },
  cookies: {
    description: "YT Aluminium 不使用广告或追踪 Cookie。本页列出网站在你的浏览器里保存了什么，以及原因。",
    sections: ({ quote, L }) => [
      ["简单来说", ["本网站不使用广告 Cookie，不会在其他网站上追踪你，自己也不设置任何 Cookie，所以没有 Cookie 弹窗。", "为了让网站正常使用，它会在你的浏览器里保存少量内容。我们看不到这些内容。"]],
      [
        "浏览器里保存了什么",
        [
          ...(quote ? ["报价清单（yt-quote-v3）：你添加的产品，下次回来时清单还在。直到你删除这些产品或清除浏览器数据为止。"] : []),
          "节假日通知（yt-holiday-seen）：记住你已关闭节假日通知，这样不会每个页面都弹出一次。关闭标签页后自动删除。",
          "语言提示（yt-lang-suggest-dismissed）：记住你已关闭语言提示或选好了语言，之后不再显示。",
          ...(quote ? ["报价草稿（yt-quote-draft）：把你在首页输入框里输入或拍照的内容带到报价页面。报价页面读取后立即删除，关闭标签页时也会删除。"] : []),
        ],
      ],
      [
        "其他服务",
        [
          "联系页面的地图来自 Google 地图，只有在你点击“显示地图”后才会加载，届时 Google 可能按照自己的隐私政策设置 Cookie。",
          "WhatsApp、微信和电子邮件链接会打开相应的应用。你在那里发送的内容按照它们各自的政策处理。",
          "我们使用 Vercel Web Analytics 统计访问量。每次浏览页面时，它会记录页面地址、时间、你从哪个网站过来、你的大概位置（国家、州和城市），以及你的浏览器、操作系统和设备类型。它不设置 Cookie。为了统计访客人数，它会根据你的浏览器请求生成一个临时代码，24 小时后删除。我们只用这些信息了解网站的使用情况，不会用来识别你的身份。",
          "我们的托管服务商 Vercel 会保存一般的技术日志（例如 IP 地址和浏览器类型），用于运行和保护网站，不会用来在其他网站上追踪你。",
        ],
      ],
      [
        "你可以怎么做",
        [
          quote
            ? "你可以随时在浏览器设置里清除本网站保存的所有内容，也可以在报价页面删除清单里的产品。即使浏览器禁止保存，网站也能正常使用，只是下次访问时不会记住你的报价清单。"
            : "你可以随时在浏览器设置里清除本网站保存的所有内容。即使浏览器禁止保存，网站也能正常使用。",
          <>想了解我们如何处理你发来的资料，请看我们的{L("/privacy", "隐私政策")}。</>,
        ],
      ],
    ],
  },
  terms: {
    description: "YT Aluminium 网站使用条款，包括产品图片、图纸、尺寸和颜色可以参考到什么程度。",
    sections: ({ L }) => [
      ["关于本条款", [`本网站由 ${legalName}（ABN ${abn}）运营，经营名称为 ${name}，地址：${addr}。使用本网站即表示你同意本条款。本条款只适用于网站本身，不是我们的销售条款。`]],
      [
        "产品信息仅供参考",
        [
          "图片、3D 模型、动画、截面图、尺寸和颜色只是帮助你认出产品，不是工程图或加工图。不同屏幕显示的颜色也会有差别。",
          "在订货、切料或施工之前，请先跟我们确认尺寸、型材、表面处理和是否配套；如果颜色或配合很重要，请向我们要样品。",
          "产品是否适合你的工程、是否符合相关建筑规范和标准，由你或你的安装师傅负责确认。",
        ],
      ],
      ["价格、库存和订单", ["本网站不显示价格，也不接受下单。产品、包装和库存可能随时变化，不另行通知。价格或订单以我们跟你确认为准。"]],
      ["网站内容", ["本网站上的文字、图片、图纸、3D 模型和标志归我们所有，或经授权使用。你可以浏览和打印，用于向我们订货或用我们的产品规划工程。未经我们书面许可，不得复制或用于其他用途。"]],
      ["链接和其他服务", ["本网站有链接通往他人运营的服务，例如 Google 地图和 WhatsApp。我们不对这些服务的内容或运作负责。"]],
      [
        "我们的责任",
        [
          "我们尽力保持网站准确、可用，但不保证没有错误或一直在线。在法律允许的范围内，如果你没有跟我们确认细节就依赖网站信息而造成损失，我们不承担责任。",
          "本条款不排除或限制你根据《澳大利亚消费者法》或其他不可排除的法律所享有的任何权利或保障。",
        ],
      ],
      ["隐私", [<>我们的{L("/privacy", "隐私政策")}说明了我们如何处理个人信息。</>]],
      ["适用法律", ["本条款受澳大利亚新南威尔士州法律管辖。"]],
      ["更改和问题", [`我们可能会更新本条款，页面顶部的日期就是最近一次更改的日期。有问题请联系：${zh.contact}。`]],
    ],
  },
};

const ko: LegalText = {
  updated: "최종 수정일: {date}",
  contact: `${mobile}, ${phone} 또는 ${email}`,
  privacy: {
    description: "YT Aluminium이 호주 개인정보 원칙에 따라 개인정보를 수집, 이용, 보관, 보호하는 방법을 안내합니다.",
    sections: ({ quote, L }) => [
      ["회사 정보", [`이 방침은 ${legalName}(ABN ${abn})에 적용됩니다. 상호는 ${name}, 주소는 ${addr}입니다. 이 방침에서 "저희"는 YT Aluminium을 말합니다. 저희는 호주 1988년 개인정보보호법(연방)의 호주 개인정보 원칙에 따라 개인정보를 처리합니다.`]],
      [
        "수집하는 정보",
        [
          ...(quote ? ["웹사이트에서 견적을 요청하실 때: 이름, 전화번호, 회사명(선택), 배송 지역 또는 직접 수령 여부, 메모, 제품 목록, 첨부하신 목록 사진이나 파일."] : []),
          "전화, 이메일, WhatsApp, 위챗으로 연락하실 때: 이름, 전화번호, 주소, 주문하실 제품 등 알려 주신 정보.",
          "제품을 구매하실 때: 공급, 배송, 청구서 발행에 필요한 정보.",
          "웹사이트를 보실 때 Vercel Web Analytics가 페이지 주소, 시간, 어느 사이트에서 오셨는지, 대략적인 위치(국가, 지역, 도시), 브라우저, 운영체제, 기기 종류를 기록합니다. 쿠키는 쓰지 않습니다. 방문자 수를 세기 위해 브라우저 요청으로 만든 임시 코드를 쓰며, 이 코드는 24시간 후 삭제됩니다. 이 정보로 개인을 식별하지 않습니다.",
          "건강, 인종, 종교 같은 민감한 정보는 요청하지 않습니다. 문의하실 때 이런 정보는 적지 말아 주세요. 이름을 밝히지 않고도 제품과 가격을 문의하실 수 있습니다.",
        ],
      ],
      [
        "이용 목적",
        [
          "어떤 페이지가 유용한지 파악해 웹사이트를 개선하고, 견적 회신, 문의 답변, 주문 공급과 배송 또는 직접 수령 준비, 법에서 요구하는 사업 및 세무 기록 보관에 사용합니다.",
          "마케팅에 쓰지 않고, 뉴스레터를 보내지 않으며, 누구에게도 정보를 팔거나 빌려주지 않습니다.",
          "전화번호나 이메일을 남기지 않으시면 답변을 드리지 못할 수 있습니다.",
        ],
      ],
      [
        "정보를 공유하는 곳",
        [
          "업무에 꼭 필요한 사람과 서비스에만 공유합니다. 저희 직원, 주문을 배송하는 택배사나 기사, 저희 회계사입니다.",
          `웹사이트와 이메일을 운영하는 서비스 업체: Vercel Inc.는 이 웹사이트를 호스팅하고 방문 수를 집계하며, ${quote ? "Resend는 웹사이트에서 보낸 견적 요청을 저희 메일함으로 전달하고, " : ""}Google(Gmail)은 저희 이메일을 운영합니다. 이 업체들은 미국에 있으며 정보를 호주 밖에 저장할 수 있습니다. 웹사이트와 이메일 운영 목적으로만 이용합니다.`,
          "고객 계정과 청구서는 MYOB로 관리하고, 사업 기록은 온라인 저장 서비스에 보관합니다. 이 업체들도 정보를 호주 밖에 저장할 수 있습니다.",
          "법에서 요구하는 경우 정보를 제공할 수 있습니다.",
        ],
      ],
      ["기기에 저장되는 정보", [<>{quote ? "견적 목록과 몇 가지 웹사이트 설정은" : "몇 가지 웹사이트 설정은"} 저희 시스템이 아니라 고객님의 브라우저에 저장됩니다. 자세한 내용은 {L("/cookies", "쿠키 정책")}을 참고해 주세요.</>]],
      [
        "정보 보호",
        [
          `이 웹사이트는 HTTPS 암호화를 사용합니다.${quote ? " 웹사이트 자체에는 견적 요청이 남지 않으며, 저희 직원만 볼 수 있는 메일함으로 바로 전달됩니다." : ""} 종이 기록은 저희 사업장에 보관합니다.`,
          "다시 찾아 주실 때 도와드릴 수 있도록 고객 계정 정보는 거래가 없는 계정도 보관합니다. 청구서와 기타 사업 기록은 법에 따라 최소 7년간 보관합니다. 보관 의무가 없는 정보는 삭제를 요청하실 수 있습니다.",
          "정보 유출로 심각한 피해가 생길 수 있으면 고객님께 알리고, 필요한 경우 호주 정보위원회 사무국(OAIC)에도 신고합니다.",
        ],
      ],
      ["내 정보 확인 및 수정", [`${ko.contact}로 연락하시면 저희가 보관 중인 개인정보를 확인하거나 수정 또는 삭제를 요청하실 수 있습니다. 30일 안에 답변드리며 비용은 없습니다.`]],
      [
        "문의 및 불만",
        [
          `연락처: ${ko.contact}. 주소: ${addr}. 30일 안에 답변드립니다.`,
          <>답변이 만족스럽지 않으시면 호주 정보위원회 사무국(OAIC)에 불만을 제기하실 수 있습니다. 웹사이트 {oaic}, 전화 1300 363 992.</>,
        ],
      ],
      ["방침 변경", ["정보 처리 방식이 바뀌면 이 페이지를 업데이트합니다. 맨 위의 날짜가 마지막 수정일입니다."]],
    ],
  },
  cookies: {
    description: "YT Aluminium은 광고나 추적용 쿠키를 쓰지 않습니다. 웹사이트가 브라우저에 무엇을 왜 저장하는지 안내합니다.",
    sections: ({ quote, L }) => [
      ["요약", ["이 웹사이트는 광고 쿠키를 쓰지 않고, 다른 웹사이트에서 고객님을 추적하지 않으며, 자체 쿠키도 설정하지 않습니다. 그래서 쿠키 배너가 없습니다.", "사이트가 제대로 작동하도록 몇 가지 정보를 고객님의 브라우저에 저장합니다. 저희는 이 정보를 볼 수 없습니다."]],
      [
        "브라우저에 저장되는 정보",
        [
          ...(quote ? ["견적 목록(yt-quote-v3): 담아 두신 제품을 저장해 다시 오셔도 목록이 그대로 있습니다. 제품을 지우거나 브라우저 데이터를 삭제할 때까지 유지됩니다."] : []),
          "휴무 안내(yt-holiday-seen): 휴무 안내를 닫으셨다는 것을 기억해 페이지마다 다시 뜨지 않게 합니다. 탭을 닫으면 삭제됩니다.",
          "언어 안내(yt-lang-suggest-dismissed): 언어 안내를 닫으셨거나 언어를 고르셨다는 것을 기억해 다시 보여 드리지 않습니다.",
          ...(quote ? ["견적 임시 저장(yt-quote-draft): 홈페이지 입력란에 쓰거나 찍으신 내용을 견적 페이지로 넘깁니다. 견적 페이지가 읽는 즉시, 그리고 탭을 닫을 때 삭제됩니다."] : []),
        ],
      ],
      [
        "다른 서비스",
        [
          "문의 페이지의 지도는 Google 지도입니다. '지도 보기'를 누르실 때만 불러오며, 이때 Google이 자체 개인정보 처리방침에 따라 쿠키를 설정할 수 있습니다.",
          "WhatsApp, 위챗, 이메일 링크를 누르면 해당 앱이 열립니다. 그곳에서 보내시는 내용은 각 서비스의 정책에 따라 처리됩니다.",
          "방문 수는 Vercel Web Analytics로 집계합니다. 페이지를 볼 때마다 페이지 주소, 시간, 어느 사이트에서 오셨는지, 대략적인 위치(국가, 지역, 도시), 브라우저, 운영체제, 기기 종류를 기록합니다. 쿠키는 쓰지 않습니다. 방문자 수를 세기 위해 브라우저 요청으로 만든 임시 코드를 쓰며, 24시간 후 삭제됩니다. 이 정보는 웹사이트 이용 현황을 파악하는 데만 쓰고, 개인을 식별하는 데 쓰지 않습니다.",
          "호스팅 업체 Vercel은 웹사이트 운영과 보호를 위해 일반적인 기술 로그(IP 주소, 브라우저 종류 등)를 보관합니다. 이 로그로 다른 웹사이트에서 고객님을 추적하지 않습니다.",
        ],
      ],
      [
        "선택 사항",
        [
          quote
            ? "브라우저 설정에서 이 웹사이트가 저장한 내용을 언제든지 지울 수 있고, 견적 페이지에서 목록의 제품을 삭제할 수도 있습니다. 브라우저가 저장을 막아도 웹사이트는 정상적으로 작동하며, 다만 다음 방문 때 견적 목록이 남아 있지 않습니다."
            : "브라우저 설정에서 이 웹사이트가 저장한 내용을 언제든지 지울 수 있습니다. 브라우저가 저장을 막아도 웹사이트는 정상적으로 작동합니다.",
          <>보내 주신 정보를 어떻게 처리하는지는 {L("/privacy", "개인정보 처리방침")}을 참고해 주세요.</>,
        ],
      ],
    ],
  },
  terms: {
    description: "YT Aluminium 웹사이트 이용약관입니다. 제품 사진, 도면, 치수, 색상을 어디까지 참고할 수 있는지도 안내합니다.",
    sections: ({ L }) => [
      ["약관 안내", [`이 웹사이트는 ${legalName}(ABN ${abn})에서 운영합니다. 상호는 ${name}, 주소는 ${addr}입니다. 웹사이트를 이용하시면 이 약관에 동의하는 것으로 봅니다. 이 약관은 웹사이트에만 적용되며, 제품 판매 조건이 아닙니다.`]],
      [
        "제품 정보는 참고용입니다",
        [
          "사진, 3D 모델, 애니메이션, 단면도, 치수, 색상은 제품을 알아보기 쉽게 돕기 위한 것입니다. 설계 도면이나 가공 도면이 아니며, 색상은 화면마다 다르게 보일 수 있습니다.",
          "주문, 절단, 시공 전에 치수, 프로파일, 마감, 호환 여부를 저희와 꼭 확인하시고, 색상이나 맞춤이 중요하면 샘플을 요청해 주세요.",
          "제품이 현장에 맞는지, 관련 건축 법규와 기준을 충족하는지는 고객님 또는 시공 담당자가 확인하셔야 합니다.",
        ],
      ],
      ["가격, 재고, 주문", ["웹사이트에는 가격이 나오지 않으며 주문도 받지 않습니다. 제품, 포장 단위, 재고는 예고 없이 바뀔 수 있습니다. 가격과 주문은 저희가 직접 확인해 드려야 확정됩니다."]],
      ["콘텐츠 저작권", ["이 웹사이트의 글, 사진, 도면, 3D 모델, 로고는 저희 소유이거나 허락을 받아 사용하는 것입니다. 저희에게 주문하거나 저희 제품으로 작업을 계획하기 위해 보고 인쇄하실 수 있습니다. 그 밖의 목적으로 복사하거나 다시 사용하려면 저희의 서면 허락이 필요합니다."]],
      ["링크와 외부 서비스", ["이 웹사이트에는 Google 지도, WhatsApp 등 다른 회사가 운영하는 서비스로 가는 링크가 있습니다. 해당 서비스의 내용이나 운영은 저희가 책임지지 않습니다."]],
      [
        "책임의 범위",
        [
          "웹사이트를 정확하고 원활하게 유지하려고 노력하지만, 오류가 없거나 항상 접속된다고 약속하지는 않습니다. 법이 허용하는 범위에서, 저희와 확인하지 않고 웹사이트 정보만 믿어서 생긴 손해는 책임지지 않습니다.",
          "이 약관은 호주 소비자법이나 배제할 수 없는 다른 법에 따른 고객님의 권리나 보장을 배제하거나 제한하지 않습니다.",
        ],
      ],
      ["개인정보", [<>개인정보를 어떻게 처리하는지는 {L("/privacy", "개인정보 처리방침")}에서 확인하실 수 있습니다.</>]],
      ["준거법", ["이 약관에는 호주 뉴사우스웨일스주 법이 적용됩니다."]],
      ["변경 및 문의", [`이 약관은 바뀔 수 있으며, 맨 위의 날짜가 마지막 수정일입니다. 문의: ${ko.contact}`]],
    ],
  },
};

// Keeps English names, numbers and addresses in the right order inside Arabic sentences.
const iso = (t: string) => `\u2066${t}\u2069`;

const ar: LegalText = {
  updated: "آخر تحديث: {date}",
  contact: `${iso(mobile)} أو ${iso(phone)} أو ${iso(email)}`,
  privacy: {
    description: "كيف تجمع YT Aluminium المعلومات الشخصية وتستخدمها وتحفظها وتحميها وفق مبادئ الخصوصية الأسترالية.",
    sections: ({ quote, L }) => [
      ["من نحن", [`تنطبق هذه السياسة على ${iso(`${legalName} (ABN ${abn})`)}، التي تعمل باسم ${iso(name)}، وعنوانها ${iso(addr)}. نقصد بكلمة "نحن" في هذه السياسة YT Aluminium. نتعامل مع المعلومات الشخصية وفق مبادئ الخصوصية الأسترالية الواردة في قانون الخصوصية لعام 1988 (الاتحادي).`]],
      [
        "ما الذي نجمعه",
        [
          ...(quote ? ["عند إرسال طلب عرض سعر من هذا الموقع: اسمك ورقم هاتفك واسم شركتك (اختياري) ومنطقة التوصيل أو اختيار الاستلام بنفسك والملاحظات وقائمة المنتجات وأي صورة أو ملف للقائمة ترفقه."] : []),
          "عند التواصل معنا بالهاتف أو البريد الإلكتروني أو واتساب أو ويتشات: البيانات التي تعطينا إياها، مثل اسمك ورقم هاتفك وعنوانك وما تريد طلبه.",
          "عند الشراء منا: البيانات اللازمة لتوريد الطلب وتوصيله وإصدار الفاتورة.",
          "عند تصفح هذا الموقع، تسجّل Vercel Web Analytics عنوان الصفحة والوقت والموقع الذي جئت منه وموقعك التقريبي (الدولة والولاية والمدينة) ونوع المتصفح ونظام التشغيل والجهاز. ولا تستخدم ملفات تعريف الارتباط (الكوكيز). ولحساب عدد الزوار تستخدم رمزًا مؤقتًا يُنشأ من طلب متصفحك ويُحذف بعد 24 ساعة. لا نستخدم هذه المعلومات لمعرفة هويتك.",
          "لا نطلب معلومات حساسة مثل المعلومات الصحية أو العرقية أو الدينية، فالرجاء عدم ذكرها في طلبك. ويمكنك السؤال عن المنتجات والأسعار دون ذكر اسمك.",
        ],
      ],
      [
        "كيف نستخدمها",
        [
          "لمعرفة الصفحات المفيدة وتحسين الموقع، وللرد بالأسعار والإجابة عن أسئلتك وتوريد طلبك وتوصيله أو ترتيب استلامه، وللاحتفاظ بالسجلات التجارية والضريبية التي يفرضها القانون.",
          "لا نستخدم بياناتك للتسويق، ولا نرسل نشرات بريدية، ولا نبيع بياناتك أو نؤجرها لأي أحد.",
          "إذا لم تترك لنا رقم هاتف أو بريدًا إلكترونيًا، فقد لا نتمكن من الرد عليك.",
        ],
      ],
      [
        "مع من نشاركها",
        [
          "فقط مع من نحتاجهم لإنجاز العمل: موظفونا، وشركة الشحن أو السائق الذي يوصل طلبك، ومحاسبنا.",
          `مزوّدو الخدمات الذين يشغّلون موقعنا وبريدنا: تستضيف Vercel Inc. هذا الموقع وتحسب الزيارات، ${quote ? "وتوصل Resend طلبات عروض الأسعار المرسلة من الموقع إلى بريدنا، " : ""}وتدير Google (Gmail) بريدنا الإلكتروني. مقرّ هؤلاء المزوّدين في الولايات المتحدة، وقد يخزّنون المعلومات خارج أستراليا. ولا نستخدمهم إلا لتشغيل الموقع والبريد.`,
          "نحفظ حسابات العملاء والفواتير في MYOB، ونستخدم خدمات تخزين عبر الإنترنت للسجلات التجارية. وقد يخزّن هؤلاء المزوّدون المعلومات خارج أستراليا.",
          "وقد نكشف المعلومات أيضًا عندما يفرض القانون ذلك.",
        ],
      ],
      ["ما يُحفظ على جهازك", [<>{quote ? "تُحفظ قائمة عرض السعر وبعض إعدادات الموقع" : "تُحفظ بعض إعدادات الموقع"} في متصفحك أنت، وليس في أنظمتنا. راجع {L("/cookies", "سياسة ملفات تعريف الارتباط")}.</>]],
      [
        "كيف نحميها",
        [
          `يستخدم الموقع تشفير HTTPS.${quote ? " ولا يحتفظ الموقع نفسه بنسخة من طلبات عروض الأسعار، بل تصل مباشرة إلى بريدنا الإلكتروني الذي لا يطّلع عليه إلا موظفونا." : ""} ونحفظ السجلات الورقية في مقرّنا.`,
          "نحتفظ ببيانات حسابات العملاء، ومنها الحسابات غير النشطة، لنخدمك إذا عدت إلينا. ونحتفظ بالفواتير والسجلات التجارية الأخرى سبع سنوات على الأقل كما يفرض القانون. ويمكنك أن تطلب حذف البيانات التي لم نعد ملزمين بالاحتفاظ بها.",
          "إذا كان تسرّب البيانات قد يسبب لك ضررًا جسيمًا، فسنبلغك بذلك، ونبلغ مكتب مفوض المعلومات الأسترالي (OAIC) عند الحاجة.",
        ],
      ],
      ["الاطلاع على بياناتك أو تصحيحها", [`يمكنك أن تطلب الاطلاع على المعلومات الشخصية التي نحتفظ بها عنك، أو تصحيحها أو حذفها، بالتواصل معنا على ${ar.contact}. سنرد خلال 30 يومًا، ودون أي رسوم.`]],
      [
        "الأسئلة والشكاوى",
        [
          `تواصل معنا على ${ar.contact} أو على العنوان ${iso(addr)}. سنرد خلال 30 يومًا.`,
          <>إذا لم يرضك ردّنا، يمكنك تقديم شكوى إلى مكتب مفوض المعلومات الأسترالي عبر {oaic} أو على الرقم 1300 363 992.</>,
        ],
      ],
      ["التغييرات على هذه السياسة", ["سنحدّث هذه الصفحة إذا تغيّرت طريقة تعاملنا مع المعلومات. ويبيّن التاريخ في أعلى الصفحة آخر تحديث."]],
    ],
  },
  cookies: {
    description: "لا تستخدم YT Aluminium ملفات تعريف ارتباط إعلانية أو للتتبع. توضح هذه الصفحة ما يحفظه الموقع في متصفحك ولماذا.",
    sections: ({ quote, L }) => [
      ["باختصار", ["لا يستخدم هذا الموقع ملفات تعريف ارتباط إعلانية، ولا يتتبعك عبر المواقع الأخرى، ولا يضع أي ملفات تعريف ارتباط خاصة به. لهذا لا توجد نافذة موافقة على الكوكيز.", "يحفظ الموقع بعض الأمور في متصفحك ليعمل كما تتوقع، ولا يمكننا رؤيتها."]],
      [
        "ما يُحفظ في متصفحك",
        [
          ...(quote ? ["قائمة عرض السعر (yt-quote-v3): المنتجات التي تضيفها، لتجد القائمة كما هي عند عودتك. تبقى حتى تحذف المنتجات أو تمسح بيانات المتصفح."] : []),
          "إشعار العطلة (yt-holiday-seen): يتذكر أنك أغلقت إشعار العطلة حتى لا يظهر من جديد في كل صفحة. يُحذف عند إغلاق علامة التبويب.",
          "اقتراح اللغة (yt-lang-suggest-dismissed): يتذكر أنك أغلقت اقتراح اللغة أو اخترت لغة، حتى لا يظهر مرة أخرى.",
          ...(quote ? ["مسودة الطلب (yt-quote-draft): تنقل ما تكتبه أو تصوّره في المربع في الصفحة الرئيسية إلى صفحة عرض السعر. تُحذف فور قراءتها في صفحة عرض السعر، وعند إغلاق علامة التبويب."] : []),
        ],
      ],
      [
        "خدمات أخرى",
        [
          "الخريطة في صفحة التواصل من خرائط Google، ولا تُحمَّل إلا عند الضغط على \"اعرض الخريطة\"، وقد تضع Google حينها ملفات تعريف ارتباط خاصة بها وفق سياسة الخصوصية لديها.",
          "روابط واتساب وويتشات والبريد الإلكتروني تفتح تلك التطبيقات، وما ترسله عبرها يخضع لسياساتها.",
          "نحسب الزيارات باستخدام Vercel Web Analytics. عند كل مشاهدة صفحة تسجّل عنوان الصفحة والوقت والموقع الذي جئت منه وموقعك التقريبي (الدولة والولاية والمدينة) ونوع المتصفح ونظام التشغيل والجهاز. ولا تستخدم ملفات تعريف الارتباط. ولحساب عدد الزوار تستخدم رمزًا مؤقتًا يُنشأ من طلب متصفحك ويُحذف بعد 24 ساعة. نستخدم هذه المعلومات فقط لمعرفة كيفية استخدام الموقع، ولا نستخدمها لمعرفة هويتك.",
          "تحتفظ شركة الاستضافة Vercel بسجلات تقنية معتادة (مثل عنوان IP ونوع المتصفح) لتشغيل الموقع وحمايته، ولا تستخدمها لتتبعك عبر المواقع الأخرى.",
        ],
      ],
      [
        "خياراتك",
        [
          quote
            ? "يمكنك مسح كل ما حفظه هذا الموقع في أي وقت من إعدادات المتصفح، أو حذف المنتجات من قائمتك في صفحة عرض السعر. ويعمل الموقع حتى لو منع متصفحك الحفظ، لكن قائمتك لن تبقى بين الزيارات."
            : "يمكنك مسح كل ما حفظه هذا الموقع في أي وقت من إعدادات المتصفح. ويعمل الموقع حتى لو منع متصفحك الحفظ.",
          <>لمعرفة كيف نتعامل مع البيانات التي ترسلها إلينا، راجع {L("/privacy", "سياسة الخصوصية")}.</>,
        ],
      ],
    ],
  },
  terms: {
    description: "شروط استخدام موقع YT Aluminium، ومنها إلى أي حد يمكن الاعتماد على صور المنتجات ورسوماتها ومقاساتها وألوانها.",
    sections: ({ L }) => [
      ["عن هذه الشروط", [`يدير هذا الموقع ${iso(`${legalName} (ABN ${abn})`)}، التي تعمل باسم ${iso(name)}، وعنوانها ${iso(addr)}. باستخدامك الموقع فإنك توافق على هذه الشروط. وهي تخص الموقع فقط، وليست شروط بيع البضائع.`]],
      [
        "معلومات المنتجات للاسترشاد فقط",
        [
          "الصور والنماذج ثلاثية الأبعاد والرسوم المتحركة ورسومات المقاطع والمقاسات والألوان موجودة لتساعدك على التعرّف على المنتجات. وهي ليست رسومات هندسية أو رسومات تصنيع، وتختلف الألوان من شاشة إلى أخرى.",
          "قبل الطلب أو القص أو التركيب، تأكد معنا من المقاسات والمقاطع والتشطيبات ومدى التوافق، واطلب عينة إذا كان اللون أو التركيب مهمًا.",
          "أنت أو من يركّب لك مسؤول عن التأكد من أن المنتج مناسب للعمل ومطابق لأنظمة البناء والمعايير المعمول بها.",
        ],
      ],
      ["الأسعار والمخزون والطلبات", ["لا يعرض الموقع الأسعار ولا يستقبل الطلبات. وقد تتغير المنتجات والعبوات والتوفر دون إشعار. ولا يُعتمد السعر أو الطلب إلا بعد أن نؤكده لك."]],
      ["محتوى الموقع", ["النصوص والصور والرسومات والنماذج ثلاثية الأبعاد والشعار في هذا الموقع ملك لنا أو مستخدمة بإذن. يمكنك مشاهدتها وطباعتها للطلب منا أو للتخطيط لعمل يستخدم منتجاتنا. ولا يجوز نسخها أو إعادة استخدامها لأي غرض آخر دون إذن كتابي منا."]],
      ["الروابط والخدمات الأخرى", ["يحتوي الموقع على روابط لخدمات يديرها آخرون، مثل خرائط Google وواتساب. ولسنا مسؤولين عن محتواها أو طريقة عملها."]],
      [
        "مسؤوليتنا",
        [
          "نحرص على أن يكون الموقع دقيقًا ومتاحًا، لكننا لا نضمن خلوّه من الأخطاء أو عمله طوال الوقت. وفي الحدود التي يسمح بها القانون، لسنا مسؤولين عن أي خسارة تنتج عن الاعتماد على الموقع دون التأكد من التفاصيل معنا.",
          "لا شيء في هذه الشروط يستبعد أو يقيّد أي حق أو ضمان لك بموجب قانون المستهلك الأسترالي أو أي قانون آخر لا يجوز استبعاده.",
        ],
      ],
      ["الخصوصية", [<>توضح {L("/privacy", "سياسة الخصوصية")} لدينا كيف نتعامل مع المعلومات الشخصية.</>]],
      ["القانون المعمول به", ["تخضع هذه الشروط لقوانين ولاية نيو ساوث ويلز في أستراليا."]],
      ["التغييرات والأسئلة", [`قد نحدّث هذه الشروط، ويبيّن التاريخ في أعلى الصفحة آخر تغيير. للاستفسار: ${ar.contact}.`]],
    ],
  },
};

export const LEGAL: Record<Locale, LegalText> = { en, zh, ko, ar };
