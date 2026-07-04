import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const TermsOfService = () => {
     useEffect(() => {
        window.scrollTo(0, 0);
      }, []);
  return (
    <div>
      <Navbar />
      <div className="mx-auto pt-[80.8px] mb-8">
        {/* HEADER SECTION */}
        <div className="py-16 px-4 bg-[#eaebf5] mb-8">
          <h2 className="text-3xl lg:text-6xl sm:text-4xl md:text-3xl font-bold text-primary container mx-auto text-center md:text-left">
            Terms Of Use
          </h2>
        </div>

        {/* CONTENT SECTION */}
        <div className="container px-3 sm:px-3 md:px-4 lg:px-8 mx-auto">
          <p className="text-lg leading-relaxed mb-6">
            These Terms of Use ("<b>Terms of Use</b>") are applicable to your access to and use of the elewell website located at{" "}
            <a href="https://elewell.shop/" className="text-[#3d4d5f] hover:underline underline">
              elewell.shop
            </a>{" "}
            (throughout these Terms of Use, and the website may collectively be referred to as the "<b>Site</b>" or may be referred to individually) and any materials, information, products, or services ("<b>Services</b>") provided through the Site operated by or on behalf of elewell and/or our owners and/or affiliates (collectively "<b>Company</b>," "<b>our</b>," "<b>us</b>," or "<b>we</b>") or contracted by elewell and provided by a third party (collectively "<b>Third Party</b>").
          </p>

          <p className="text-lg leading-relaxed mb-6">
            Your access to and use of the Site, and the information and Services available through the Site, are subject to the terms, conditions and notices contained in or referenced in these Terms of Use, as well as any other written agreement between us and you. In addition, when using particular Services on the Site, you will be subject to any posted rules applicable to those Services that may contain terms and conditions in addition to those in these Terms of Use.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            By accessing or using the Site, you agree to these Terms of Use, as updated from time to time. Please read them carefully. If you do not understand or agree to be bound by these Terms of Use, do not access or use the Site or Services. We may revise these Terms of Use at any time and any revisions will take effect immediately upon posting on this Site, unless we state otherwise. Please check this Site periodically for updates.
          </p>

          {/* PRIVACY POLICY */}
          <h3 className="text-lg font-bold mt-10 mb-4">Privacy Policy</h3>
          <p className="text-lg leading-relaxed mb-6">
            The Elewell Privacy Policy and California Privacy Notice are part of these Terms of Use and are incorporated into the Terms of Use by this reference. By accepting these Terms of Use, you agree to our collection, use, and disclosure of information as described in the Privacy Policy and California Privacy Notice as modified from time to time. We encourage you to review the Privacy Policy and California Privacy Notice at{" "}
            <Link to={"/privacypolicy"} className="text-[#3d4d5f] hover:underline underline">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link to={"/ccpa"} className="text-[#3d4d5f] hover:underline underline">
              CCPA
            </Link>.
          </p>

          {/* NOT MEDICAL ADVICE */}
          <h3 className="text-lg font-bold mt-10 mb-4">Not Medical Advice</h3>
          <p className="text-lg leading-relaxed mb-6">
            The contents of the Site and Services are for informational purposes only and are intended to assist you in understanding your health. The content is not intended to be a substitute for professional medical advice, diagnosis, or treatment.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Always seek the advice of your physician or other qualified health providers with any questions you may have regarding a medical condition.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            We assume no liability or responsibility for damages or injury to persons or property arising from any use of any materials, contents, products, supplies, information, ideas, or advice contained in the app, elewell, and/or services.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            You acknowledge and agree that certain Services provided through the Site and Services, depend on information that you input into the Site. We do not recommend or endorse any drug or product or course of treatment.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            We do not recommend or endorse any specific prescription drug or product or health care provider or pharmacy that may be mentioned on the Site. Reliance on any information provided by us, our employees or Third Parties is solely at your own risk. The information provided by the Site and Services is not a basis for diagnosis of any medical condition, disease, or therapy.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            You are advised to always seek the advice of your doctor or other qualified healthcare provider regarding any medical condition and before starting any new treatment or altering your existing treatment. The app, elewell, and the services are not intended as a substitute for professional advice from a qualified healthcare provider familiar with you and your unique medical history. You understand and agree that you shall not disregard professional medical advice or delay seeking professional medical advice because of something you read or learned from the app, elewell, and/or the services.
          </p>

          {/* OUR SERVICES */}
          <h3 className="text-lg font-bold mt-10 mb-4">Our Services</h3>
          <p className="text-lg leading-relaxed mb-6">
            Services offered through the Site are NOT health insurance benefits or policies and are not intended as a substitute for health insurance. By ordering from{" "}
            <a href="https://elewell.shop/" className="text-[#3d4d5f] hover:underline underline">
              elewell.shop
            </a>{" "}
            you agree that you may not submit a claim for telemedicine services provided to Medicare, any other federal payor, or any state or private payor.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            While there may be a preferred pharmacy used, patient has the ability to direct their prescription to any pharmacy of their choosing.  Please email{" "}
            <a href="mailto:support@elewell.shop" className="text-[#3d4d5f] hover:underline underline">
              support@elewell.shop
            </a>{" "}
            if you would like to use your own pharmacy before completing your order.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            There is no guarantee that a patient will be treated by a provider.  As determined by the provider, care or specific treatments may not be appropriate for each patient.  Each provider reserves the right to deny care for potential misuse of services or for any other reason if, in the professional judgment of the provider, the provision of services is not medically or ethically appropriate.  There is no guarantee that a patient will be issued a prescription and that the decision of whether a prescription is appropriate will be made in the professional judgment of the provider.
          </p>

          {/* IMPORTANT CONTACT INFORMATION */}
          <h3 className="text-lg font-bold mt-10 mb-4">Important Contact Information by State</h3>
          
          <h3 className="text-lg font-bold mt-6 mb-4">Florida bill of rights for weight loss</h3>
          <p className="text-lg leading-relaxed mb-6">
            <a href="http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0501/Sections/0501.0575.html" className="text-[#3d4d5f] hover:underline underline break-all" target="_blank" rel="noopener noreferrer">
              http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0501/Sections/0501.0575.html
            </a>
          </p>

          <h3 className="text-lg font-bold mt-6 mb-4">California notice to consumers</h3>
          <p className="text-lg leading-relaxed mb-6">
            Medical doctors are licensed and regulated by the Medical Board of California.
            <br />
            <a href="tel:1-800-633-2322">(800) 633-2322</a> <br />
            <a href="http://www.mbc.ca.gov/" className="text-[#3d4d5f] hover:underline underline" target="_blank" rel="noopener noreferrer">
              www.mbc.ca.gov/
            </a>
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Complaints may be filed online at <a href="http://www.mbc.ca.gov/" className="text-[#3d4d5f] hover:underline underline" target="_blank" rel="noopener noreferrer">http://www.mbc.ca.gov/</a>
            Breeze/Complaints.aspx or submitted in hard copy form. A Consumer Complaint Form, including instructions for completing it, may be found at <a href="http://www.mbc.ca.gov/" className="text-[#3d4d5f] hover:underline underline" target="_blank" rel="noopener noreferrer">http://www.mbc.ca.gov/</a>
            <strong>Consumers/Complaints</strong><br />
            Submit_By_Mail.aspx. A hard copy Consumer Complaint Form should be submitted to:<br />
            Medical Board of California <br />
            Central Complaint Unit <br />
            2005 Evergreen Street, Suite 1200 <br />
            Sacramento, CA 95815
          </p>
          <p className="text-lg leading-relaxed mb-6">
            The Central Complaint Unit of the Medical Board of California can be contacted by phone at <a href="tel:1-800-633-2322" className="text-[#3d4d5f] hover:underline underline">1-800-633-2322</a> or <a href="tel:916-263-2382" className="text-[#3d4d5f] hover:underline underline">916-263-2382</a>.
          </p>

          <h3 className="text-lg font-bold mt-6 mb-4">TEXAS</h3>
          <p className="text-lg leading-relaxed mb-6">
            Complaints about physicians, as well as other licensees and registrants of the Texas Medical Board, including physician assistants, acupuncturists, and surgical assistants may be reported for investigation to:
            <br /><br />
            Texas Medical Board
            <br />
            Attention: Investigators
            <br />
            333 Guadalupe, Tower 3, Suite 610
            <br />
            P.O Box 2018, MC-263
            <br />
            Austin, TX 78768-2018
            <br /><br />
            Assistance in filing a complaint is available by calling 1-800-201-9353. For more information, visit <a href="http://www.tmb.state.tx.us/" className="text-[#3d4d5f] hover:underline underline" target="_blank" rel="noopener noreferrer">www.tmb.state.tx.us</a>
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Las quejas sobre médicos, asi como sobre otros profesionales acreditados e inscritos del Consejo Médico de Tejas, incluyendo asistentes de médicos, practicantes de acupuntura y asistentes de cirugia, se pueden presentar en la siguiente dirección para ser investigadas:
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Texas Medical Board Attention: Investigations 333 Guadalupe, Tower 3, Suite 610 P.O. Box 2018, MC-263 Austin, Texas 78768-2018
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Si necesita ayuda para presentar una queja, lame al: 1-800-201-9353, Para obtener más información, visite nuestro sitio web en <a href="http://www.tmb.state.tx.us/" className="text-[#3d4d5f] hover:underline underline" target="_blank" rel="noopener noreferrer">www.tmb.state.tx.us</a>.
          </p>

          <h3 className="text-lg font-bold mt-6 mb-4">KANSAS</h3>
          <p className="text-lg leading-relaxed mb-6">
            It is unlawful for any person who is not licensed under the Kansas Healing Arts Act to open or maintain an office for the practice of the healing arts in this State. This office is maintained under the authority of a person who is licensed to practice the healing arts of Kansas.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Questions and concerns regarding this professional practice may be directed to:
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Kansas State Board Of Healing Arts <br />
            800 SW Jackson, Lower Level-Suite A <br />
            Topeka, Kansas 66612 <br />
            Phone: <a href="tel:(785)%20296-7413" className="text-[#3d4d5f] hover:underline underline">(785) 296-7413</a> <br />
            Toll Free: <a href="tel:1(888)%20886-7205" className="text-[#3d4d5f] hover:underline underline">1(888) 886-7205</a> <br />
            Fax: (785) 296-0852 <br />
            Website: <a href="www.ksbha.org" className="text-[#3d4d5f] hover:underline underline" target="_blank" rel="noopener noreferrer">www.ksbha.org</a>
          </p>

          <p className="text-lg leading-relaxed mb-6">
            The Site and Services are intended for personal, non-commercial use only. Use of the Services is voluntary.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            You agree that you are responsible for all phone and data charges you incur through the use of the Site.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            We reserve the right to disable the Site or specific features or functionality or make them available to anyone for any reason at any time, without notice or liability to you.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Upon termination or cancellation, your rights of participation in the Services automatically terminate and you must immediately stop use of the Site and the Services under these Terms of Use. Any sections of these Terms of Use which by their nature are intended to survive, shall survive termination or cancellation.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            You acknowledge and agree that the Services may be provided by Third Parties, including prescriptions by participating pharmacies. We do not guarantee the quality of the Services or products offered by any Third Party, including but not limited to any participating pharmacy, any vendor, or any service provider. Our Site is provided to you in part as a tool to evaluate an estimated price at the time of pricing search for a particular prescription drug. Our Site and Services do not constitute advice on how to manage your overall prescription drug costs or your health.
          </p>


          {/* ELECTRONIC COMMUNICATIONS */}
          <h3 className="text-lg font-bold mt-10 mb-4">Electronic Communications</h3>
          <p className="text-lg leading-relaxed mb-6">
            We may allow you to request and receive pricing information and coupons via communications including, but not limited to, text messaging and email. When you use the Site or send text messages or e-mail to us, you are communicating with us electronically. By using the Services and/or requesting pricing and other information and coupons from us, you are consenting to be contacted with prescription-related information and to receive communications from us electronically by SMS or text messages, emails or by posting notices on the site. SMS consent will not be shared with third party providers. You acknowledge that texting and email are not secure methods of communication and that there may be some risk that the information in the communication(s) could be read by an unauthorized third party. You agree that all agreements, notices, disclosures, and other communications that we provide to you electronically satisfy any legal requirement that such communications be in writing.
          </p>

          {/* Elewell INTELLECTUAL PROPERTY */}
          <h3 className="text-lg font-bold mt-10 mb-4">Elewell Intellectual Property</h3>
          <p className="text-lg leading-relaxed mb-6">
            All content included in, or made available through, the Site, such as text, graphics, logos, designs, data, button icons, images, audio clips, digital downloads, data compilations, specialized content, technical data, documentation, know-how, and software, along with the compilation of such content, is the property of Company or its content suppliers, is protected by United States and international copyright laws, and may be subject to other intellectual property protections, including patent and trademark rights under United States, other national laws, or international law. All elements of the Site, including without limitation the general design of the Site and the content included therein, are protected by trade dress, copyright, moral rights, trademark, and other laws relating to intellectual property rights. The Site may be used only for the intended purpose for which it is being made available. You may not modify any of the materials and you may not copy, distribute, transmit, display, perform, reproduce, publish, license, create derivative works from, transfer, or sell any information or work contained on the Site. Except as authorized under the copyright laws, you are responsible for obtaining permission before reusing any copyrighted material that is available on the Site. For purposes of these Terms of Use, the use of any such material on any other mobile application, website, or online service is prohibited. You shall comply with all applicable domestic and international laws, statutes, ordinances, and regulations regarding your use of the Site. The Site, their content, and all related rights shall remain the exclusive property of Company or its licensors unless otherwise expressly agreed.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            All custom graphics, icons, logos, design marks and service names are registered trademarks, trademarks or service marks of Elewell and its owners. All other trademarks or service marks are property of their respective owners. Nothing in these Terms of Use grants you any right to use any trademark, service mark, logo, and/or the name of Elewell.
          </p>

          {/* MINORS AND USE OF SERVICE */}
          <h3 className="text-lg font-bold mt-10 mb-4">Minors and Use of Service as a Legal Guardian</h3>
          <p className="text-lg leading-relaxed mb-6">
            You must be 18 years of age or older to access or use the Site. By using the Site, you represent that you are 18 years of age or older. If you use the Site as the parent or legal guardian on behalf of a minor, you will be fully responsible for complying with these <a href="https://www.igniterx.com/pages/terms-of-use" className="text-[#3d4d5f] hover:underline underline" target="_blank" rel="noopener noreferrer">Terms of Use</a>.
          </p>

          {/* YOUR CONDUCT */}
          <h3 className="text-lg font-bold mt-10 mb-4">Your Conduct</h3>
          <p className="text-lg leading-relaxed mb-6">
            You agree to comply with all laws, rules, and regulations applicable to your use of the Site. In addition, when using the Site, you agree to:
          </p>
          <ul className="list-disc pl-6 space-y-3 text-lg leading-relaxed mb-6 wp-block-list">
            <li>Not take any action that interferes with the proper working of the Site, compromises the security of the Site, or otherwise damages the Site or any materials and information available through the Site.</li>
            <li>Not solicit the performance of any illegal activity or other activity that infringes our rights or the rights of others.</li>
            <li>Not attempt to gain unauthorized access to any portion or feature of the Site, to any other systems or networks connected to the Site, to any of our servers, or to any of the Services offered on or through the Site, including but not limited to by hacking, password "mining," or any other unauthorized means.</li>
            <li>Not probe, scan, or test the vulnerability of the Site or any network connected to the Site.</li>
            <li>Not attempt to breach the security or bypass the authentication measures on the Site or any network connected to the Site.</li>
            <li>Not upload or transmit any viruses, files, or programs designed to interrupt, destroy, or limit the functionality of any computer software or hardware or telecommunications equipment to the Site.</li>
            <li>Not use the Site, or any Service or information made available or offered by or through the Site, in any way where the purpose is to reveal any information, other than your own information, or the information of a person in which you are legally authorized under applicable law to manage his or her care (such as a child or parent), or information that we make available to you through the Site.</li>
            <li>Not use any automated means to collect information or content from or otherwise access the Site, including but not limited to through the use of technical tools known as robots, spiders, or scrapers, without our prior permission.</li>
            <li>Provide accurate and current information, and not to provide information that attempts to impersonate another individual.</li>
            <li>Maintain and promptly update such information to keep it accurate and current.</li>
            <li>Be financially responsible for all use of the Site.</li>
          </ul>
          <p className="text-lg leading-relaxed mb-6">
            You may not use the Site for any purpose that is unlawful or prohibited by these Terms of Use, or to solicit the performance of any illegal activity or other activity which infringes the rights of Company or others. You agree that we may at any time, and at our sole discretion, terminate your access to the Site without prior notice to you for violating any of the above provisions.
          </p>

          {/* MARKETING */}
          <h3 className="text-lg font-bold mt-10 mb-4">Marketing</h3>
          <p className="text-lg leading-relaxed mb-6">
            Regardless of whether you have chosen to opt out of certain marketing offers from us, by using the Site you agree that we may market our services and the services of other companies on the Site through the use of banner ads, "hyper-links", and other similar marketing devices. Products offered will be at our sole discretion and may be provided by us and/or companies not affiliated with us. Non-affiliated companies will be solely responsible and liable for the provision of or failure to provide stated services, benefits, or products. We do not legally endorse or guarantee products or services provided by non-affiliated companies.
          </p>

          {/* ACCURACY OF INFORMATION */}
          <h3 className="text-lg font-bold mt-10 mb-4">Accuracy of Information</h3>
          <p className="text-lg leading-relaxed mb-6">
            We attempt to be as accurate as possible in the provision of the Services made available through the Site. Despite our efforts, the information on the Site and/or provided through the Services may occasionally be inaccurate, incomplete, or out of date. If a price referenced through the Site is not as described, your sole remedy is to accept the correct pricing or forgo the transaction.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            We make no representation as to the completeness, accuracy, or currency of any information on the site or provided as part of the services. You acknowledge that we have no duty or obligation to maintain the accuracy of, or update any such information, and agree that your reliance on any such information is at your own risk.
          </p>

          {/* LINKS TO OTHER SITES */}
          <h3 className="text-lg font-bold mt-10 mb-4">Links to Other Sites</h3>
          <p className="text-lg leading-relaxed mb-6">
            Our Site may include links to external third-party websites and online services that are not under our control. We are not responsible for the collection, use, and disclosure of your information on those websites and other online services provided by those third parties. We encourage you to review the privacy policies and terms of use of each website and other online service you visit. The inclusion of links to external third-party websites and online services does not imply endorsement of, or association with, such websites and online services by us, or any warranty of any kind, either express or implied.
          </p>

          {/* SECURITY AND SAFETY */}
          <h3 className="text-lg font-bold mt-10 mb-4">Security and Safety</h3>
          <p className="text-lg leading-relaxed mb-6">
            You understand that the uploading of information to your mobile device in connection with the App and submitting information to the Site is at your own risk and that we are not responsible for unauthorized access to or use of any personal or other information. All information uploaded to the App may be stored on your mobile device and you understand that the security and safety of your mobile device is your sole responsibility.
          </p> 

       
          {/* DISCLAIMER OF WARRANTIES */}
          <h3 className="text-lg font-bold mt-10 mb-4">Disclaimer of Warranties</h3>
          <p className="text-lg leading-relaxed mb-6">
            We provide access to <a href="https://elewell.shop/" className="text-[#3d4d5f] hover:underline underline">elewell.shop</a>, the app, and services, including services provided by third parties, "as is" and without any warranty or condition, express, implied or statutory. We specifically disclaim any implied warranties of title, merchantability, and fitness for a particular purpose and non-infringement. We are not responsible for any third party services or conduct of providers of third party services. We do not warrant elewell.Shop, the app, and/or the services will be uninterrupted or error free. There may be delays, omissions, interruptions, and inaccuracies in the content available through elewell.Shop, the app, and services. We do not make any representations, nor do we endorse the accuracy, completeness, timeliness, or reliability of any advice, opinion, statement, alert, notification or other material or data displayed or uploaded or distributed through elewell.Shop, the app, and/or services. We reserve the right to correct any errors or omissions in elewell.Shop, the app, and services. We do not guarantee or warrant that elewell.Shop, the app, and/or services or materials that may be downloaded from the services do not contain viruses, works, "trojan horses" or other destructive materials; we are not liable for any damages or harm attributed to such features. If you rely on elewell.Shop, the app, and/or the services and any materials available through the services, you do so solely at your own risk. By using third party services, you hereby waive and release any claims against us for any and all responsibility or liability to any damage, or any other claim, that may arise in connection with usage of the third party services. You assume total responsibility and risk for use of elewell.Shop, the app, and the services or information, and hyperlinked sites. Services and information provided by hyperlinked sites or third parties may be subject to the additional terms and conditions of those providers. We make no warranty that the site or service will meet your requirements, or that service will be uninterrupted, timely, secure or error free, nor do we make any warranty as to the results that may be obtained from the use of the service or as to the accuracy or reliability of any information obtained through the site or service or that any defects will be corrected. We make no warranty regarding any goods or services purchased through the site or through hyperlinked sites. No advice or information, whether oral or written, obtained by you from us will create any warranty not expressly made herein.
          </p>

          {/* OTHER LIMITATIONS OF LIABILITY */}
          <h3 className="text-lg font-bold mt-10 mb-4">Other Limitations of Liability</h3>
          <p className="text-lg leading-relaxed mb-6">
            We cannot and do not assume any liability for unauthorized or fraudulent use of <a href="https://elewell.shop/" className="text-[#3d4d5f] hover:underline underline">elewell.shop</a>, The app, and services. By accessing the site and services, you agree to hold harmless and waive all claims against us and our related parties and third parties regarding the information provided and your use of it. In addition, you agree that under no circumstances will we or our related parties be liable to you for any direct, indirect, incidental, special, consequential, punitive or exemplary damages – even if we have been advised of the possibility of such damages – or for any loss of profits or revenue, including but not limited to loss of sales, profit, revenue, goodwill, or downtime, (however arising in tort, contract, or otherwise) regardless of our negligence or whether we knew or should have known of the possibility of such damages. Our entire liability and your exclusive remedy with respect to any dispute or claim related to the site and services is your stopping your use of the site and services. The limitations of liability provided in this agreement inure to the benefit of the company and to all of our respective officers, directors, employees, attorneys and agents. Because some states do not allow the exclusion or limitation of liability for consequential or incidental damages, in such states liability is limited to the fullest extent permitted by law.
          </p>

          {/* INDEMNIFICATION */}
          <h3 className="text-lg font-bold mt-10 mb-4">Indemnification</h3>
          <p className="text-lg leading-relaxed mb-6">
            You shall indemnify, defend and hold harmless company and its respective officers, directors, employees, and agents from and against all losses, claims, liabilities, demands, complaints, actions, damages, judgments, settlements, fines, penalties, expenses, and costs (including without limitation reasonable attorneys' fees) that arise out of or in connection with (a) your violation of applicable laws, (b) your misuse of the site or services, and (c) your breach of these terms or any other terms on the site. We reserve, and you grant to us, the exclusive right to assume the defense and control of any matter subject to indemnification by you (subject to your continuing indemnification).
          </p>

          {/* DISPUTE RESOLUTION */}
          <h3 className="text-lg font-bold mt-10 mb-4">Dispute Resolution</h3>
          <p className="text-lg leading-relaxed mb-6">
            You agree to use the dispute resolution procedures set forth herein with respect to any controversy or claim arising out of or relating to these Terms of Use or their breach. Any dispute between you and Company arising out of or in connection with these Terms of Use will be settled by a binding arbitration in San Diego, California, in accordance with the then-current rules and procedures of Judicial Arbitration and Mediation Services, Inc. (JAMS). The arbitrator will apply the law in accordance with the laws of the State of California. Judgment on the award rendered by the arbitrator may be entered in any court of competent jurisdiction. You agree that, any provision of law notwithstanding, the arbitrator will have the authority to award the prevailing party its costs and reasonable attorneys' fees. Any disputes between you and other users of this Site are not the responsibility of the Company.
          </p>

          {/* CHANGES TO TERMS */}
          <h3 className="text-lg font-bold mt-10 mb-4">Changes to These Terms of Use</h3>
          <p className="text-lg leading-relaxed mb-6">
            We reserve the right to modify these Terms of Use, in whole or in part, at our own discretion at any time. Modifications shall be effective immediately upon the linking of modified Terms of Use to the Site. Please check the "last updated" date at the top of this page to determine if these Terms of Use have been modified since you last reviewed them. Your continued use of the Site after that date means you agree to these updated Terms of Use.
          </p>

          {/* ACCESS OR USE OUTSIDE US */}
          <h3 className="text-lg font-bold mt-10 mb-4">Access or Use Outside the United States</h3>
          <p className="text-lg leading-relaxed mb-6">
            Although the Site may be accessed by any user worldwide, the Site and Services are intended only for use by United States residents, are presented solely as a service to visitors and subscribers located in the United States of America ("U.S.") and its territories, and therefore may not comply with legal requirements of foreign countries. Elewell and the App are intended for use only by residents of the United States and its territories. Users residing outside of the U.S. and its territories are not permitted to register or to use the Services.
          </p>

          {/* GOVERNING LAW */}
          <h3 className="text-lg font-bold mt-10 mb-4">Governing Law</h3>
          <p className="text-lg leading-relaxed mb-6">
            These Terms of Use are to be governed by and construed in accordance with the laws of the State of Georgia, exclusive of its choice of law rules and matters affecting copyrights, trademarks, and patents under U.S. federal law.
          </p>

          {/* SEVERABILITY */}
          <h3 className="text-lg font-bold mt-10 mb-4">Severability</h3>
          <p className="text-lg leading-relaxed mb-6">
            If an arbitrator or legal authority determines that any part of these Terms of Use is illegal or unenforceable, then such part will be eliminated, and the remaining Terms of Use will remain in force and effect and continue to apply to your use of the Site and our Services.
          </p>

          {/* ENTIRE AGREEMENT */}
          <h3 className="text-lg font-bold mt-10 mb-4">Entire Agreement</h3>
          <p className="text-lg leading-relaxed mb-6">
            These Terms of Use and any documents expressly incorporated by reference constitute the entire agreement between Company and you pertaining to your use of the Site and supersede all prior agreements, representations and warranties, both written and oral with respect to the Site.
          </p>

          {/* OPERATION OF THE SITE */}
          <h3 className="text-lg font-bold mt-10 mb-4">Operation of the Site</h3>
          <p className="text-lg leading-relaxed mb-6">
            We reserve the right to do any of the following, at any time, at our sole discretion, with or without notice, and without any liability to you: (a) modify, suspend, or terminate operation of or your access to the Site, or any portion of the Site, including but not limited to for your violation of these Terms of Use; (b) modify or change the Site, or any portion of the Site; and (c) interrupt the regular operation of the Site, or any portion of the Site, as necessary to perform routine or non-routine maintenance, to correct errors, or to make other changes to the Site.
          </p>

          {/* CONTACT US */}
          <h3 className="text-lg font-bold mt-10 mb-4">Contact Us</h3>
          <p className="text-lg leading-relaxed mb-6">
            If you have any questions or concerns about the Site or these <a href="https://elewell.shop/pages/terms-of-use" className="text-[#3d4d5f] hover:underline underline">Terms of Use</a>, please contact us at <a href="mailto:support@elewell.shop" className="text-[#3d4d5f] hover:underline underline">support@elewell.shop</a>.
          </p>

          {/* DMCA NOTICE */}
          <h3 className="text-lg font-bold mt-10 mb-4">Digital Millennium Copyright Act ("DMCA") Notice</h3>
          <p className="text-lg leading-relaxed mb-6">
            In operating the Site, we may act as a "services provider" (as defined by DMCA) and offer services as an online provider of materials and links to third party websites. As a result, third party materials that we do not own or control may be transmitted, stored, accessed or otherwise made available while using the Site. Elewell has in place certain legally mandated procedures regarding allegations of copyright infringement occurring on the Site. We have adopted a policy that provides for the immediate removal of any content or the suspension of any user that is found to have infringed on the rights of elewell.shop or of a third party, or that has otherwise violated any intellectual property laws or regulations, or any of the terms and conditions of these Terms of Use. If you believe any material available via the Site or Services infringes, specifically or generally upon a copyright, you should notify us using the notice procedure for claimed infringement under the DMCA (17 U.S.C. Sect. 512(c)(2)). We will respond expeditiously to remove or disable access to the material claimed to be infringing upon said copyright and will follow the procedures specified in the DMCA to resolve the claim between the notifying party and the alleged infringer who provided the content. We may give notice to our users of any infringement notice by means of a general notice on any of our websites, electronic mail to a user's e-mail address in our records, or by written communication sent by first-class mail to a user's physical address in our records. If you receive such an infringement notice, you may provide counter-notification in writing to the designated agent that includes the information below. Our designated agent (i.e., proper party for notice) to whom you should address infringement notices under the DMCA is <a href="mailto:support@elewell.shop" className="text-[#3d4d5f] hover:underline underline">support@elewell.shop</a>.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TermsOfService;
