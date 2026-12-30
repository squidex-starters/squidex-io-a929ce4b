import Link from 'next/link';
import type { Plan } from '@/lib/content';
import { Check, Photo } from './elements';

export function Plans({ plans }: { plans: Plan[] }) {
    return (
        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {plans.map(plan => (
                <article
                    key={plan.id}
                    className={`rounded-box flex flex-col gap-4 p-6 shadow-lg ${plan.badge ? 'border-primary border-2' : 'border-base-300 border'}`}
                >
                    {plan.badge && <p className='badge badge-primary self-center font-semibold'>{plan.badge}</p>}
                    <h3 className='text-center text-2xl'>{plan.name}</h3>
                    <div className='text-center'>
                        <p className='text-heading text-3xl'>{plan.price}</p>
                        {plan.period && <p className='text-sm uppercase'>{plan.period}</p>}
                        {plan.yearly && <p className='mt-2 font-semibold'>{plan.yearly}</p>}
                    </div>
                    <ul className='grid grow content-start gap-2'>
                        {plan.points?.map(point => (
                            <li key={point} className='flex gap-2'>
                                <Check className='text-link' />
                                {point}
                            </li>
                        ))}
                        {plan.missing?.map(point => (
                            <li key={point} className='flex gap-2'>
                                <span aria-hidden='true' className='w-4 text-center'>
                                    –
                                </span>
                                <del>{point}</del>
                                <span className='sr-only'>(not included)</span>
                            </li>
                        ))}
                    </ul>
                    <Link href={plan.buttonUrl} className='btn btn-secondary rounded-full uppercase'>
                        {plan.buttonLabel}
                    </Link>
                    {plan.note && <p className='text-sm'>{plan.note}</p>}
                    <Photo id={plan.noteImage?.[0]} alt='Powered by Squidex' className='w-30 self-center' />
                </article>
            ))}
        </div>
    );
}
