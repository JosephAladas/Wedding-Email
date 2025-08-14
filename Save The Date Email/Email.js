require('dotenv').config();

const { Pool } = require('pg');

// Uses standard PG env vars: PGHOST, PGUSER, PGPASSWORD, PGDATABASE, PGPORT
const pool = new Pool();

const nodemailer = require('nodemailer');

let transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: 'josephjunk2021@gmail.com',
    pass: process.env.GMAIL_PASS
  }
});

// REPLACE the constant emailBody with this function:
const getEmailBody = (person) => `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Save the Date</title>
  </head>
  <body style="margin:0; padding:0; background-color:#faf5ec;">

    <!-- Optional: visible personalized line -->
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#faf5ec;">
      <tr>
        <td align="center" style="padding: 20px;">
          <p style="margin: 0; font-family: Livvic, sans-serif; line-height: 150%; color: #708871; font-size: 20px;">
            ${person.name}, Save the date for Christina &amp; Xavier's wedding
          </p>
        </td>
      </tr>
    </table>

    <!-- Wrapper Table -->
    <table
      width="100%"
      cellpadding="0"
      cellspacing="0"
      border="0"
      style="background-color:#faf5ec;"
    >
      <tr>
        <td align="center" style="padding: 0px; margin: 0; line-height: 0;">

          <!-- First image: Full image -->
          <table width="100%" style="max-width: 600px;">
            <tr>
              <td>
                <img
                  src="https://i.imgur.com/17WBAX6.jpg"
                  alt="Save the Date"
                  style="width: 100%; max-width: 600px; height: auto; display: block; line-height: 0; font-size: 0; margin: 0; padding: 0;"
                />
              </td>
            </tr>
          </table>

          <!-- Second image: CROPPED -->
          <table width="100%" style="max-width: 600px;">
            <tr>
              <td style="padding: 0; margin: 0; line-height: 0;">
                <div style="
				  padding: 0;
                  width: 100%;
                  max-width: 600px;
                  height: 275px; /* adjust this to control how much shows */
                  overflow: hidden;
				  margin-top: -5px;
                ">
                  <img
                    src="https://i.imgur.com/qU1OBaG.jpg"
                    alt="Event Details"
                    style="width: 100%; max-width: 600px; height: auto; display: block; line-height: 0; font-size: 0; margin: 0; padding: 0;"
                  />
                </div>
              </td>
            </tr>
          </table>

		  <!-- Photo before Add to Calendar -->
			<table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px;">
			<tr>
				<td align="center" style="padding: 0 0 10px 0;">
				<img
					src="https://imgur.com/U7aT5Om.jpg"
					alt="Christina Selfie"
					style="width: 100%; max-width: 500px; height: auto; display: block; border: 0; line-height: 0; font-size: 0; margin: 0; padding: 0; border-radius: 20px;"
				/>
				</td>
			</tr>
			</table>

			<!-- spacer -->
			<table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px;">
			<tr>
				<td height="16" style="line-height: 16px; font-size: 0;">&nbsp;</td>
			</tr>
			</table>

		  <!-- Email-safe calendar buttons with icons - responsive multi-row layout -->
          <!-- (unchanged block below) -->
${/* keep your entire calendar buttons block EXACTLY as you had it */''}
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin: 0; padding: 0; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt;">
    <tr>
        <td align="center" style="padding: 0 0 10px 0;">
            <p style="margin: 0; font-family: Livvic, sans-serif; line-height: 150%; color: #708871; font-size: 20px;">
                Add to Calendar
            </p>
        </td>
    </tr>
    <tr>
        <td align="center" style="padding: 15px 0;">
            <!-- Responsive container that allows wrapping -->
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width: 600px; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt;">
                <tr>
                    <td align="center" style="padding: 0;">
                        <!-- Buttons container with wrapping -->
                        <div style="display: inline-block; text-align: center; width: 100%; font-size: 0;">
                            <!-- Google Calendar -->
                            <div style="display: inline-block; vertical-align: top; margin: 5px; font-size: 16px;">
                                <!--[if mso]>
                                <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="https://addcal.io/e/0hvb4im9ryoy/google" style="height:36px;v-text-anchor:middle;width:90px;" arcsize="10%" stroke="f" fillcolor="#ffffff">
                                    <w:anchorlock/>
                                    <center>
                                <![endif]-->
                                <a href="https://addcal.io/e/0hvb4im9ryoy/google" target="_blank" 
                                   style="background-color:#ffffff;border:1px solid #dddddd;border-radius:4px;color:#333333;display:inline-block;font-family:Arial,sans-serif;font-size:12px;font-weight:600;line-height:34px;text-align:center;text-decoration:none;width:90px;-webkit-text-size-adjust:none;mso-hide:all;">
                                    <img src="https://addcal.co/static/cals/gcal.png" alt="Google" width="16" height="16" style="display:inline-block;vertical-align:middle;margin-right:3px;border:0;" /> Google
                                </a>
                                <!--[if mso]>
                                    </center>
                                </v:roundrect>
                                <![endif]-->
                            </div>
                            
                            <!-- Apple Calendar -->
                            <div style="display: inline-block; vertical-align: top; margin: 5px; font-size: 16px;">
                                <!--[if mso]>
                                <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="https://addcal.io/e/0hvb4im9ryoy/apple" style="height:36px;v-text-anchor:middle;width:90px;" arcsize="10%" stroke="f" fillcolor="#ffffff">
                                    <w:anchorlock/>
                                    <center>
                                <![endif]-->
                                <a href="https://addcal.io/e/0hvb4im9ryoy/apple" target="_blank" 
                                   style="background-color:#ffffff;border:1px solid #dddddd;border-radius:4px;color:#333333;display:inline-block;font-family:Arial,sans-serif;font-size:12px;font-weight:600;line-height:34px;text-align:center;text-decoration:none;width:90px;-webkit-text-size-adjust:none;mso-hide:all;">
                                    <img src="https://addcal.co/static/cals/apple.png" alt="Apple" width="16" height="16" style="display:inline-block;vertical-align:middle;margin-right:3px;border:0;" /> Apple
                                </a>
                                <!--[if mso]>
                                    </center>
                                </v:roundrect>
                                <![endif]-->
                            </div>
                            
                            <!-- Outlook -->
                            <div style="display: inline-block; vertical-align: top; margin: 5px; font-size: 16px;">
                                <!--[if mso]>
                                <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="https://addcal.io/e/0hvb4im9ryoy/outlook" style="height:36px;v-text-anchor:middle;width:90px;" arcsize="10%" stroke="f" fillcolor="#ffffff">
                                    <w:anchorlock/>
                                    <center>
                                <![endif]-->
                                <a href="https://addcal.io/e/0hvb4im9ryoy/outlook" target="_blank" 
                                   style="background-color:#ffffff;border:1px solid #dddddd;border-radius:4px;color:#333333;display:inline-block;font-family:Arial,sans-serif;font-size:12px;font-weight:600;line-height:34px;text-align:center;text-decoration:none;width:90px;-webkit-text-size-adjust:none;mso-hide:all;">
                                    <img src="https://addcal.co/static/cals/outlook.png" alt="Outlook" width="16" height="16" style="display:inline-block;vertical-align:middle;margin-right:3px;border:0;" /> Outlook
                                </a>
                                <!--[if mso]>
                                    </center>
                                </v:roundrect>
                                <![endif]-->
                            </div>
                        </div>
                    </td>
                </tr>
            </table>
            
            <!-- MSO fallback for Outlook -->
            <!--[if mso]>
             <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse: collapse;">
                <tr>
                    <td align="center" style="padding: 0;">
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
                            <tr>
                                <td align="center" style="padding: 0 3px;">
                                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="https://addcal.io/e/0hvb4im9ryoy/google" style="height:36px;v-text-anchor:middle;width:90px;" arcsize="10%" stroke="f" fillcolor="#ffffff">
                                        <w:anchorlock/>
                                        <center style="color:#333333;font-family:Arial,sans-serif;font-size:12px;font-weight:600;">
                                            Google
                                        </center>
                                    </v:roundrect>
                                </td>
                                <td align="center" style="padding: 0 3px;">
                                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="https://addcal.io/e/0hvb4im9ryoy/apple" style="height:36px;v-text-anchor:middle;width:90px;" arcsize="10%" stroke="f" fillcolor="#ffffff">
                                        <w:anchorlock/>
                                        <center style="color:#333333;font-family:Arial,sans-serif;font-size:12px;font-weight:600;">
                                            Apple
                                        </center>
                                    </v:roundrect>
                                </td>
                                <td align="center" style="padding: 0 3px;">
                                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="https://addcal.io/e/0hvb4im9ryoy/outlook" style="height:36px;v-text-anchor:middle;width:90px;" arcsize="10%" stroke="f" fillcolor="#ffffff">
                                        <w:anchorlock/>
                                        <center style="color:#333333;font-family:Arial,sans-serif;font-size:12px;font-weight:600;">
                                            Outlook
                                        </center>
                                    </v:roundrect>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td align="center" style="padding: 5px 0 0 0;">
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
                            <tr>
                                <td align="center" style="padding: 0 3px;">
                                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="https://addcal.io/e/0hvb4im9ryoy/office365" style="height:36px;v-text-anchor:middle;width:90px;" arcsize="10%" stroke="f" fillcolor="#ffffff">
                                        <w:anchorlock/>
                                        <center style="color:#333333;font-family:Arial,sans-serif;font-size:12px;font-weight:600;">
                                            Office
                                        </center>
                                    </v:roundrect>
                                </td>
                                <td align="center" style="padding: 0 3px;">
                                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="https://addcal.io/e/0hvb4im9ryoy/yahoo" style="height:36px;v-text-anchor:middle;width:90px;" arcsize="10%" stroke="f" fillcolor="#ffffff">
                                        <w:anchorlock/>
                                        <center style="color:#333333;font-family:Arial,sans-serif;font-size:12px;font-weight:600;">
                                            Yahoo
                                        </center>
                                    </v:roundrect>
                                </td>
                                                                <td align="center" style="padding: 0 3px;">
                                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="https://addcal.io/e/0hvb4im9ryoy/ics" style="height:36px;v-text-anchor:middle;width:90px;" arcsize="10%" stroke="f" fillcolor="#ffffff">
                                        <w:anchorlock/>
                                        <center style="color:#333333;font-family:Arial,sans-serif;font-size:12px;font-weight:600;">
                                            ICS
                                        </center>
                                    </v:roundrect>
                                </td>
                                                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
            <![endif]-->
        </td>
    </tr>
</table> 

        </td>
      </tr>
    </table>

		<!-- Spacer -->
	<table width="100%" style="max-width: 600px;">
	<tr>
		<td height="20" style="line-height: 20px; font-size: 0;">&nbsp;</td>
	</tr>
	</table>

  </body>
</html>
`;

(async () => {
  try {
    const { rows: people } = await pool.query(
      'SELECT name, email FROM people WHERE email IS NOT NULL AND email <> \'\''
    );

    for (const person of people) {
      await transporter.sendMail({
        from: 'josephjunk2021@gmail.com',
        to: person.email,
        subject: `Save the Date for Christina & Xavier`, 
        html: getEmailBody(person),
      });
      console.log(`Email sent to ${person.name} <${person.email}>`);
    }
  } catch (err) {
    console.error('Error sending emails:', err);
  } finally {
    await pool.end();
  }
})();
