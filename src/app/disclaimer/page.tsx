import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { publicSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "All-Star Utilities website disclaimer.",
};

export default function DisclaimerPage() {
  const site = publicSiteUrl;

  return (
    <LegalPage title="Disclaimer" updated="December 7, 2026">
      <p>
        The information contained in {site} is for general information purposes only. The information is provided by {site} and
        while we endeavour to keep the information up to date and correct, we make no representations or warranties of any kind,
        express or implied, about the completeness, accuracy, reliability, suitability or availability with respect to {site} or
        the information, products, services, or related graphics contained on {site} for any purpose. Any reliance you place on
        such information is therefore strictly at your own risk.
      </p>
      <p>
        In no event will we be liable for any loss or damage including without limitation, indirect or consequential loss or
        damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the
        use of {site}.
      </p>
      <p>
        Through {site} you are able to link to other websites which are not under the control of {site}. We have no control over
        the nature, content and availability of those sites. The inclusion of any links does not necessarily imply a recommendation
        or endorse the views expressed within them.
      </p>
      <p>
        Every effort is made to keep {site} up and running smoothly. However, {site} takes no responsibility for, and will not be
        liable for, {site} being temporarily unavailable due to technical issues beyond our control.
      </p>
    </LegalPage>
  );
}
