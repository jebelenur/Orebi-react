import React from 'react'

const DashboardIndex = () => {

    const data = `<h2>This is our Title</h2><p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. <a href="#">Read More</a></p><ul><li>alu</li><li>potol</li><li>tomato</li></ul>`

    return (
        <div dangerouslySetInnerHTML={{__html: data}} className='[&>h2]:text-2x1 [&>h2]:font-bold [&>h2]:mb-4 [&>p>a]:text-blue-800 [&>p>a]:underline [&>ul]:list-disc [&>ul]:list-inside'>

        </div>
    )
}

export default DashboardIndex