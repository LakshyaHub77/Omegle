'use client'
import React, { useEffect, useRef } from 'react'

function VideoRoom({roomId}:{roomId:string}) {
    const zpref=useRef<any>(null)
    const containerRef=useRef<HTMLDivElement>(null)
  useEffect(()=>{
const start=async()=>{
    const { ZegoUIKitPrebuilt } = await import("@zegocloud/zego-uikit-prebuilt");
const userId=crypto.randomUUID()
    const kitToken =  ZegoUIKitPrebuilt.generateKitTokenForTest(
        Number(process.env.NEXT_PUBLIC_ZEGO_APP_ID),
        process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET!,
        roomId,
        userId,
        "stranger")
   const zp = ZegoUIKitPrebuilt.create(kitToken);
zpref.current=zp
 zpref.current.joinRoom({
   container: containerRef.current,
showPreJoinView:Boolean,
showTextChat:true,
maxUsers:2,
   scenario: {
           mode: ZegoUIKitPrebuilt.OneONoneCall,
    },
});  
 
    
    }
    start()
    return ()=>{
        if(zpref.current){
            try {
                zpref.current.leaveRoom()
                zpref.current.destroy()
            } catch (error) {
                zpref.current=null
            }
        }
    }
  },[roomId])
  
  
    return (
    <div className='w-full h-[80vh]'
    ref={containerRef}
    />
  )
}

export default VideoRoom