import { ExternalLinkIcon } from 'lucide-react';
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from '../ui/item';

export function Message({ content }: { content: string }) {
    const urlRegex = /((https?\:\/\/)(www.)?(([0-2][0-5]{2}\.?){4})?((\w*\.\w{2,3}))*(:\d{4,5})?(\/\w+)*(\?(\w+=\w+&?)*)?)/g;

    return (
        <div className='flex flex-col gap-2 break-all'>
            <div className=''>{content}</div>
            {content.split(urlRegex).map((part, index) => {
                if (urlRegex.test(part)) {
                    return (
                        <Item asChild className="bg-background" variant="outline" key={index}>
                            <a href={part} rel="noopener noreferrer" target="_blank">
                                <ItemContent>
                                    <ItemTitle>{part}</ItemTitle>
                                    <ItemDescription>Click to opens in a new tab.</ItemDescription>
                                </ItemContent>
                                <ItemActions>
                                    <ExternalLinkIcon className="size-4" />
                                </ItemActions>
                            </a>
                        </Item>
                    );
                }
            })}
        </div>
    )
}