import React, { useRef,useEffect } from "react";
import { useParams } from "react-router-dom";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

const Room = () => {
  const { id } = useParams();
  const meetingRef = useRef(null);
  useEffect(() => {
    if (meetingRef.current) {
      const meeting = (element) => {
        const appID = 1581137550;
        const serverSecret = "1743e3ac382b5204d0bdabf2d6368835";
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
          appID,
          serverSecret,
          id,
          Date.now().toString(),
          "Shekhar Pandit",
        );

        // Create instance object from Kit Token.
        const zp = ZegoUIKitPrebuilt.create(kitToken);
        zp.joinRoom({
          container: element,
          sharedLinks: [
            {
              name: "Personal link",
              url:
                `http://localhost:5173/room/1${id}`
            },
          ],
          scenario: {
            mode: ZegoUIKitPrebuilt.OneONoneCall, // To implement 1-on-1 calls, modify the parameter here to [ZegoUIKitPrebuilt.OneONoneCall].
          },
        });
      };
        meeting(meetingRef.current);
    }
  }, []);
  return <div ref={meetingRef}></div>;
};


export default Room;
