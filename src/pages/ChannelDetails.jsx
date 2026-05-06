import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import VideoCard from '../components/VideoCard'
import { getChannelVideos, getChannelDetails } from '../redux/channelSlice'
import { fetchSubscriptions, toggleSubscription } from '../redux/subscriptionSlice'
import { fetchChannelViews } from '../redux/viewSlice'
import convertToInternationalCurrencySystem from '../utils/convert'
import timeSince from '../utils/date'
import { colors } from '../theme'

function ChannelDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { sidebarExtend } = useSelector((state) => state.category)
  const { channelDetails } = useSelector((state) => state.channel)
  const { channelVideos } = useSelector((state) => state.channel)
const { isSubscribed, count: subscriberCount } = useSelector((state) => state.subscriptions)
  const { isAuthenticated, user } = useSelector((state) => state.auth)
  const { channelCount: viewCount } = useSelector((state) => state.views)
  var aDay = 24 * 60 * 60 * 1000;
  console.log(channelDetails.snippet)
useEffect(() => {
    dispatch(getChannelVideos(`search?channelId=${id}&part=snippet&order=date`))
    dispatch(getChannelDetails(`channels?part=snippet&id=${id}`))
    dispatch(fetchSubscriptions(id))
    dispatch(fetchChannelViews(id))
  }, [id, dispatch])

  const handleSubscribe = () => {
    if (isAuthenticated) {
      dispatch(toggleSubscription(id))
    } else {
      alert('Please login to subscribe')
}
  }
  console.log(window.innerWidth)
  return (
    <>
      <div className={`sm:hidden overlayEffect ${sidebarExtend ? "block" : "hidden"}`}></div>

      <div className={`pt-14 ml-4 pl-0  ${sidebarExtend ? "sm:pl-[180px]" : "sm:pl-[70px]"}`}>
        {/* <img style={{ backgroundSize: "cover" }} className='w-[100%] h-[100px]' src= /> */}
        <img className='w-[100%] h-[120px] sm:h-[160px] lg:h-[210px] bg-cover' style={{ background: `url(${channelDetails?.brandingSettings?.image?.bannerExternalUrl})` }} />
        <div className='flex gap-x-5 items-center my-5'>
          <img className='rounded-[40px] w-12 h-12 md:w-16 md:h-16' src={channelDetails?.snippet?.thumbnails?.medium?.url} />
          <div className='flex flex-col'>
            <h3 className='text-md md:text-xl font-medium tracking-wide'>{channelDetails?.snippet?.title}</h3>
            <div className='flex flex-col'>

<span className='text-[12px] md:text-[14px] tracking-wide font-[500]' style={{ color: colors.textTertiary }}>{channelDetails?.snippet?.customUrl}</span>
              <span className='text-[12px] md:text-[13px] tracking-wider -mt-1 font-[500]' style={{ color: colors.textTertiary }}>{convertToInternationalCurrencySystem((channelDetails?.statistics?.subscriberCount || 0) + (subscriberCount || 0))} subscribers</span>
              <span className='text-[12px] md:text-[13px] tracking-wider -mt-1 font-[500]' style={{ color: colors.textTertiary }}>{convertToInternationalCurrencySystem((channelDetails?.statistics?.viewCount || 0) + (viewCount || 0))} views</span>
            </div>
          </div>
          <button 
            onClick={handleSubscribe}
            className={`ml-auto md:ml-0 px-4 py-2 rounded-full font-medium text-sm transition-colors ${
              isSubscribed 
                ? 'bg-gray-200 text-gray-800 border border-gray-400 hover:bg-gray-300' 
                : 'bg-red-600 text-white hover:bg-red-700'
            }`}
          >
            {isSubscribed ? 'Subscribed' : 'Subscribe'}
          </button>
        </div>
        <div>
<h4 className='text-[16px] font-bold tracking-wider' style={{ color: colors.textMuted }}>VIDEOS</h4>
          <div className='mt-3 flex flex-wrap gap-x-5 gap-y-3'>
            {
              channelVideos.map((e, index) => {
                return (

                  <VideoCard key={index + 1} thumbnail={e.snippet?.thumbnails?.medium?.url} width="210px" title={e.snippet.title} channel={e.snippet.channelTitle} on={timeSince(new Date(Date.parse(e.snippet.publishedAt) - aDay))} channelId={e.snippet.channelId} videoId={e.id.videoId} />
                )
              })
            }
          </div>
        </div>
      </div>
    </>
  )
}

export default ChannelDetails