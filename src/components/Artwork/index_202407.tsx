import React, { FunctionComponent } from 'react';
import './index.scss';

import _ from 'lodash';
import { Image } from 'antd';
import {
  FilePdfFilled,
  FilePptFilled,
  FileTextFilled,
  VideoCameraFilled,
  LayoutFilled,
  MenuOutlined,
} from '@ant-design/icons';

import { textContent, paperCategory, newsCategory, experienceCategory, dataArtAwardCategory } from '../../types/data.global';
import IIB2022Logo from '../../assets/images/3-data-art/IIB2022.png';
import IIB2023Logo from '../../assets/images/3-data-art/IIB2023.png';
import InfoPlusLogo from '../../assets/images/3-data-art/info+2023.png';
import ISEA2024Logo  from '../../assets/images/3-data-art/ISEA2024.png';
import SiggraphArtLogo from '../../assets/images/3-data-art/siggraph-art-logo.png';

interface ArtworkProps {
  item: any;
  textIdx: number;
}

const Artwork: FunctionComponent<ArtworkProps> = (props) => {
  const { item, textIdx } = props

  const authorElementList: JSX.Element[] = []
  _.forEach(item.authorList, (author, idx: number) => {
    if (author === 'Yifang Wang') {
      authorElementList.push(<span className='author-highlight' key={`${textIdx}-${idx}-${author}-highlight`} id={`${textIdx}-${idx}-${author}`}>{author}</span>)
    } else {
      authorElementList.push(<span key={`${textIdx}-${idx}-${author}-common`} id={`${textIdx}-${idx}-${author}`}>{author}</span>)
    }
    if (idx < item.authorList.length - 1) {
      authorElementList.push(<span key={`${textIdx}-${idx}-${author}-comma`} id={`${textIdx}-${idx}-${author}`}>, </span>)
    }
  })
 
  return (
    <div key={item.title} className='grid-unit'>
      <div className='teaser'>
        <div className='front-div'>
          { (item.award.length > 0) ? item.award.map(((award: any) => {
            if (award === dataArtAwardCategory.IIB2022) {
              return <div className='award'><img src={IIB2022Logo} alt={dataArtAwardCategory.IIB2022} /></div>
            } else if (award === dataArtAwardCategory.IIB2023) {
              return <div className='award'><img src={IIB2023Logo} alt={dataArtAwardCategory.IIB2023} /></div>
            } else if (award === dataArtAwardCategory.INFOPLUS) {
              return <div className='award'><img src={InfoPlusLogo} alt={dataArtAwardCategory.INFOPLUS} /></div>
            } else if (award === dataArtAwardCategory.ISEA2024) {
              return <div className='award'><img src={ISEA2024Logo} alt={dataArtAwardCategory.ISEA2024} /></div>
            } else if (award === dataArtAwardCategory.SIGGRAPHART) {
              return <div className='award'><img src={SiggraphArtLogo} alt={dataArtAwardCategory.SIGGRAPHART} /></div>
            } else {
              return <></>
            }
          })) : <></>
          }
        </div>
        <div className='back-div'>
          <Image
            src={item.teaser}
            title={item.title}
            placeholder={
              <Image
                preview={false}
                src={item.teaser}
                width={200}
              />
            }
          />
        </div>
      </div>
      <div className='title'>{item.title}</div>
      <div className='author'>{authorElementList}</div>
      <div className='supp'>[{item.suppMaterialList.map((suppItem: any, idx: number) => {
            let hrefElement = <></>
            if (idx === 0) {
              if (item.suppMaterialList.length > 1) {
                hrefElement = <a href={suppItem.fileLink}>{suppItem.name} |</a>
              } else {
                hrefElement = <a href={suppItem.fileLink}>{suppItem.name}</a>
              }
            }
            else if (idx < item.suppMaterialList.length - 1) {
              hrefElement = <a href={suppItem.fileLink}> {suppItem.name} |</a>
            } else {
              hrefElement = <a href={suppItem.fileLink}> {suppItem.name}</a>
            }

            let iconElement = <></>
            if (suppItem.name === 'PDF') {
              iconElement = <FilePdfFilled />
              // iconElement = <img src={pdfIconUrl} alt='pdf-icon'/>
            } else if (suppItem.name === 'Demo Video' || suppItem.name === 'Background Video' || suppItem.name === 'Case Video') {
              iconElement = <VideoCameraFilled />
              // iconElement = <img src={videoIconUrl} alt='video-icon'/>
            } else if (suppItem.name === 'Slides') {
              iconElement = <FilePptFilled />
              // iconElement = <img src={pptIconUrl} alt='ppt-icon'/>
            } else if (suppItem.name === 'Project Page' || suppItem.name === 'Official Website') {
              iconElement = <LayoutFilled />
              // iconElement = <img src={websiteIconUrl} alt='website-icon'/>
            } else if (suppItem.name === 'Supp Material' || suppItem.name === 'ICSSI2023 Poster') {
              iconElement = <FileTextFilled />
              // iconElement = <img src={websiteIconUrl} alt='website-icon'/>
            }

            return (<div className='supp-unit-div'>
              {iconElement}
              {hrefElement}
            </div>)
          })}]</div>
      {/* <div className='supp'>
        <div className='supp-unit-div'>
          [<LayoutFilled />
          <a href={item.suppMaterialList.filter(item => item.name === 'Project Page')[0].fileLink}>Website</a>]
        </div>
      </div> */}
    </div>
  )
}

export default Artwork