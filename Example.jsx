
import Feature from '../src/Feature'

const Example = () => {

  return (
    <>
     <Feature feature1="darkmode" value={true}>
        in Dark Mode
      </Feature>
      <Feature feature1="chatEnabled" value={true}>
        {/* <Chat /> */}
      </Feature>
      </>
  );
};

export default Example