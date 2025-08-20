import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Section,
  Text,
} from "@react-email/components";
import { Tailwind } from "@react-email/tailwind";

export const EmailTemplate = ({ userName, url }) => (
  <Tailwind>
    <Html>
      <Head />
      <Body style={main}>
        <Container className="bg-gray-400 " style={container}>
          <Heading style={heading}>Hello, {userName}</Heading>
          <Text style={paragraph}>
            click verify email to verify and continue
          </Text>
          <Section style={buttonContainer}>
            <Link style={button} href={url}>
              Verify Email
            </Link>
          </Section>
        </Container>
      </Body>
    </Html>
  </Tailwind>
);

const main = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
  margin: "0 auto",
  padding: "20px 0 48px",
  maxWidth: "560px",
};

const heading = {
  fontSize: "24px",
  letterSpacing: "-0.5px",
  lineHeight: "1.3",
  fontWeight: "400",
  color: "#484848",
  padding: "17px 0 0",
};

const paragraph = {
  margin: "0 0 15px",
  fontSize: "15px",
  lineHeight: "1.4",
  color: "#3c4149",
};

const buttonContainer = {
  padding: "27px 0 27px",
};

const button = {
  backgroundColor: "#5e6ad2",
  borderRadius: "3px",
  fontWeight: "600",
  color: "#fff",
  fontSize: "15px",
  textDecoration: "none",
  textAlign: "center",
  display: "block",
  padding: "11px 23px",
};
